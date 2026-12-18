import {
    AlimentoDB,
    AlimentoInput,
    AlimentoNutriente,
    NutrienteDB,
    PlatoDB,
    RegistroComidaDB,
} from '@/types/databaseTypes/alimentacion.types';
import { getDb } from './db';

// --- NUTRIENTES ---
export async function getNutrientes(): Promise<NutrienteDB[]> {
  const db = await getDb();
  return db.getAllAsync<NutrienteDB>('SELECT * FROM nutrientes ORDER BY nombre ASC');
}

export async function insertNutriente(nombre: string, unidad: string): Promise<number> {
  const db = await getDb();
  const result = await db.runAsync(
    'INSERT OR IGNORE INTO nutrientes (nombre, unidad) VALUES (?, ?)',
    [nombre.trim(), unidad.trim() || 'g']
  );
  if (result.lastInsertRowId) return result.lastInsertRowId;

  const existente = await db.getFirstAsync<NutrienteDB>(
    'SELECT * FROM nutrientes WHERE nombre = ?',
    [nombre.trim()]
  );
  return existente!.id;
}

// --- ALIMENTOS (con sus nutrientes) ---
export async function getAlimentos(): Promise<AlimentoDB[]> {
  const db = await getDb();
  const alimentos = await db.getAllAsync<Omit<AlimentoDB, 'nutrientes'>>(
    'SELECT id, nombre, cantidad, calorias FROM alimentos ORDER BY nombre ASC'
  );

  const result: AlimentoDB[] = [];
  for (const a of alimentos) {
    const nutrientes = await db.getAllAsync<AlimentoNutriente>(
      `SELECT an.nutriente_id AS nutrienteId, n.nombre, n.unidad, an.cantidad
       FROM alimento_nutrientes an
       JOIN nutrientes n ON n.id = an.nutriente_id
       WHERE an.alimento_id = ?`,
      [a.id]
    );
    result.push({ ...a, nutrientes });
  }
  return result;
}

export async function insertAlimento(alimento: AlimentoInput): Promise<void> {
  const db = await getDb();
  const res = await db.runAsync(
    'INSERT INTO alimentos (nombre, cantidad, calorias) VALUES (?, ?, ?)',
    [alimento.nombre, alimento.cantidad, alimento.calorias]
  );
  const alimentoId = res.lastInsertRowId;

  for (const n of alimento.nutrientes) {
    await db.runAsync(
      'INSERT INTO alimento_nutrientes (alimento_id, nutriente_id, cantidad) VALUES (?, ?, ?)',
      [alimentoId, n.nutrienteId, n.cantidad]
    );
  }
}

export async function updateAlimento(id: number, alimento: AlimentoInput): Promise<void> {
  const db = await getDb();
  await db.runAsync(
    'UPDATE alimentos SET nombre = ?, cantidad = ?, calorias = ? WHERE id = ?',
    [alimento.nombre, alimento.cantidad, alimento.calorias, id]
  );
  await db.runAsync('DELETE FROM alimento_nutrientes WHERE alimento_id = ?', [id]);
  for (const n of alimento.nutrientes) {
    await db.runAsync(
      'INSERT INTO alimento_nutrientes (alimento_id, nutriente_id, cantidad) VALUES (?, ?, ?)',
      [id, n.nutrienteId, n.cantidad]
    );
  }
}

export async function deleteAlimento(id: number): Promise<void> {
  const db = await getDb();
  await db.runAsync('DELETE FROM alimentos WHERE id = ?', [id]);
}

// --- PLATOS ---
export async function getPlatos(): Promise<PlatoDB[]> {
  const db = await getDb();
  const platos = await db.getAllAsync<{ id: number; nombre: string }>(
    'SELECT * FROM platos ORDER BY nombre ASC'
  );
  const result: PlatoDB[] = [];
  for (const p of platos) {
    const rel = await db.getAllAsync<{ alimento_id: number }>(
      'SELECT alimento_id FROM plato_alimentos WHERE plato_id = ?',
      [p.id]
    );
    result.push({ ...p, alimentosIds: rel.map((r) => r.alimento_id) });
  }
  return result;
}

export async function insertPlato(nombre: string, alimentosIds: number[]): Promise<void> {
  const db = await getDb();
  const result = await db.runAsync('INSERT INTO platos (nombre) VALUES (?)', [nombre]);
  const platoId = result.lastInsertRowId;
  for (const alimentoId of alimentosIds) {
    await db.runAsync(
      'INSERT INTO plato_alimentos (plato_id, alimento_id) VALUES (?, ?)',
      [platoId, alimentoId]
    );
  }
}

export async function updatePlato(id: number, nombre: string, alimentosIds: number[]): Promise<void> {
  const db = await getDb();
  await db.runAsync('UPDATE platos SET nombre = ? WHERE id = ?', [nombre, id]);
  await db.runAsync('DELETE FROM plato_alimentos WHERE plato_id = ?', [id]);
  for (const alimentoId of alimentosIds) {
    await db.runAsync(
      'INSERT INTO plato_alimentos (plato_id, alimento_id) VALUES (?, ?)',
      [id, alimentoId]
    );
  }
}

export async function deletePlato(id: number): Promise<void> {
  const db = await getDb();
  await db.runAsync('DELETE FROM platos WHERE id = ?', [id]);
}

// --- HISTORIAL ---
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