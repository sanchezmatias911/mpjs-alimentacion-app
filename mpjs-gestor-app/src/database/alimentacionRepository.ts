import { AlimentoDB, PlatoDB, RegistroComidaDB } from '@/types/databaseTypes/alimentacion.types';
import { getDb } from './db';


// --- ALIMENTOS ---
export async function getAlimentos(): Promise<AlimentoDB[]> {
  const db = await getDb();
  return db.getAllAsync<AlimentoDB>('SELECT * FROM alimentos ORDER BY nombre ASC');
}

export async function insertAlimento(nombre: string): Promise<void> {
  const db = await getDb();
  await db.runAsync('INSERT INTO alimentos (nombre) VALUES (?)', [nombre]);
}

export async function updateAlimento(id: number, nombre: string): Promise<void> {
  const db = await getDb();
  await db.runAsync('UPDATE alimentos SET nombre = ? WHERE id = ?', [nombre, id]);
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