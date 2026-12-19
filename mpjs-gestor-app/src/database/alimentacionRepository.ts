import {
  AlimentoDB,
  AlimentoInput,
  NutrienteDB,
  PlatoAlimentoInput, // <-- 1. Importa este tipo nuevo
  PlatoDB,
  RegistroComidaDB,
} from '@/types/databaseTypes/alimentacion.types';
import { getDb } from './db';

// --- NUTRIENTES (sin cambios) ---
export async function getNutrientes(): Promise<NutrienteDB[]> {
  const db = await getDb();
  return db.getAllAsync<NutrienteDB>('SELECT id, nombre FROM nutrientes ORDER BY nombre ASC');
}

export async function insertNutriente(nombre: string): Promise<number> {
  const db = await getDb();
  const limpio = nombre.trim();
  const result = await db.runAsync(
    'INSERT OR IGNORE INTO nutrientes (nombre) VALUES (?)',
    [limpio]
  );
  if (result.lastInsertRowId) return result.lastInsertRowId;

  const existente = await db.getFirstAsync<NutrienteDB>(
    'SELECT id, nombre FROM nutrientes WHERE nombre = ?',
    [limpio]
  );
  return existente!.id;
}

// --- ALIMENTOS (CAMBIADO: sin cantidad ni peso) ---
export async function getAlimentos(): Promise<AlimentoDB[]> {
  const db = await getDb();
  const alimentos = await db.getAllAsync<Omit<AlimentoDB, 'nutrientes'>>(
    'SELECT id, nombre, calorias FROM alimentos ORDER BY nombre ASC'
  );

  const result: AlimentoDB[] = [];
  for (const a of alimentos) {
    const nutrientes = await db.getAllAsync<NutrienteDB>(
      `SELECT n.id, n.nombre
       FROM alimento_nutrientes an
       JOIN nutrientes n ON n.id = an.nutriente_id
       WHERE an.alimento_id = ?
       ORDER BY n.nombre ASC`,
      [a.id]
    );
    result.push({ ...a, nutrientes });
  }
  return result;
}

export async function insertAlimento(alimento: AlimentoInput): Promise<void> {
  const db = await getDb();
  const res = await db.runAsync(
    'INSERT INTO alimentos (nombre, calorias) VALUES (?, ?)',
    [alimento.nombre, alimento.calorias]
  );
  const alimentoId = res.lastInsertRowId;

  for (const nutrienteId of alimento.nutrientesIds) {
    await db.runAsync(
      'INSERT OR IGNORE INTO alimento_nutrientes (alimento_id, nutriente_id) VALUES (?, ?)',
      [alimentoId, nutrienteId]
    );
  }
}

export async function updateAlimento(id: number, alimento: AlimentoInput): Promise<void> {
  const db = await getDb();
  await db.runAsync(
    'UPDATE alimentos SET nombre = ?, calorias = ? WHERE id = ?',
    [alimento.nombre, alimento.calorias, id]
  );
  await db.runAsync('DELETE FROM alimento_nutrientes WHERE alimento_id = ?', [id]);
  for (const nutrienteId of alimento.nutrientesIds) {
    await db.runAsync(
      'INSERT OR IGNORE INTO alimento_nutrientes (alimento_id, nutriente_id) VALUES (?, ?)',
      [id, nutrienteId]
    );
  }
}

export async function deleteAlimento(id: number): Promise<void> {
  const db = await getDb();
  await db.runAsync('DELETE FROM alimentos WHERE id = ?', [id]);
}

// --- PLATOS (CAMBIADO: ahora guarda y lee cantidad en plato_alimentos) ---
export async function getPlatos(): Promise<PlatoDB[]> {
  const db = await getDb();
  const platos = await db.getAllAsync<{ id: number; nombre: string }>(
    'SELECT * FROM platos ORDER BY nombre ASC'
  );
  const result: PlatoDB[] = [];
  for (const p of platos) {
    const rel = await db.getAllAsync<{ alimento_id: number; cantidad: number }>(
      'SELECT alimento_id, cantidad FROM plato_alimentos WHERE plato_id = ?',
      [p.id]
    );
    result.push({
      ...p,
      alimentos: rel.map((r) => ({
        alimentoId: r.alimento_id,
        cantidad: r.cantidad ?? 1,
      })),
    });
  }
  return result;
}

export async function insertPlato(
  nombre: string,
  alimentos: PlatoAlimentoInput[]
): Promise<void> {
  const db = await getDb();
  const result = await db.runAsync('INSERT INTO platos (nombre) VALUES (?)', [nombre]);
  const platoId = result.lastInsertRowId;
  for (const item of alimentos) {
    await db.runAsync(
      'INSERT INTO plato_alimentos (plato_id, alimento_id, cantidad) VALUES (?, ?, ?)',
      [platoId, item.alimentoId, item.cantidad]
    );
  }
}

export async function updatePlato(
  id: number,
  nombre: string,
  alimentos: PlatoAlimentoInput[]
): Promise<void> {
  const db = await getDb();
  await db.runAsync('UPDATE platos SET nombre = ? WHERE id = ?', [nombre, id]);
  await db.runAsync('DELETE FROM plato_alimentos WHERE plato_id = ?', [id]);
  for (const item of alimentos) {
    await db.runAsync(
      'INSERT INTO plato_alimentos (plato_id, alimento_id, cantidad) VALUES (?, ?, ?)',
      [id, item.alimentoId, item.cantidad]
    );
  }
}

export async function deletePlato(id: number): Promise<void> {
  const db = await getDb();
  await db.runAsync('DELETE FROM platos WHERE id = ?', [id]);
}

// --- HISTORIAL (sin cambios) ---
export async function getHistorial(): Promise<RegistroComidaDB[]> {
  const db = await getDb();
  return db.getAllAsync<RegistroComidaDB>(
    'SELECT * FROM historial_comidas ORDER BY fecha_hora DESC'
  );
}

export async function insertRegistroComida(platoId: number, platoNombre: string): Promise<void> {
  const db = await getDb();
  const fechaHora = new Date().toISOString();
  await db.runAsync(
    'INSERT INTO historial_comidas (plato_id, plato_nombre, fecha_hora) VALUES (?, ?, ?)',
    [platoId, platoNombre, fechaHora]
  );
}