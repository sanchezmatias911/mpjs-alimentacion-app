import { AlimentoDB, PlatoDB, RegistroComidaDB } from '@/types/databaseTypes/alimentacion.types';
import { db } from './db';


// --- ALIMENTOS ---
export function getAlimentos(): AlimentoDB[] {
  return db.getAllSync<AlimentoDB>('SELECT * FROM alimentos ORDER BY nombre ASC');
}

export function insertAlimento(nombre: string): void {
  db.runSync('INSERT INTO alimentos (nombre) VALUES (?)', [nombre]);
}

export function updateAlimento(id: number, nombre: string): void {
  db.runSync('UPDATE alimentos SET nombre = ? WHERE id = ?', [nombre, id]);
}

export function deleteAlimento(id: number): void {
  db.runSync('DELETE FROM alimentos WHERE id = ?', [id]);
}

// --- PLATOS ---
export function getPlatos(): PlatoDB[] {
  const platos = db.getAllSync<{ id: number; nombre: string }>('SELECT * FROM platos ORDER BY nombre ASC');
  return platos.map((p) => {
    const rel = db.getAllSync<{ alimento_id: number }>(
      'SELECT alimento_id FROM plato_alimentos WHERE plato_id = ?',
      [p.id]
    );
    return { ...p, alimentosIds: rel.map((r) => r.alimento_id) };
  });
}

export function insertPlato(nombre: string, alimentosIds: number[]): void {
  const result = db.runSync('INSERT INTO platos (nombre) VALUES (?)', [nombre]);
  const platoId = result.lastInsertRowId;
  for (const alimentoId of alimentosIds) {
    db.runSync(
      'INSERT INTO plato_alimentos (plato_id, alimento_id) VALUES (?, ?)',
      [platoId, alimentoId]
    );
  }
}

export function updatePlato(id: number, nombre: string, alimentosIds: number[]): void {
  db.runSync('UPDATE platos SET nombre = ? WHERE id = ?', [nombre, id]);
  db.runSync('DELETE FROM plato_alimentos WHERE plato_id = ?', [id]);
  for (const alimentoId of alimentosIds) {
    db.runSync(
      'INSERT INTO plato_alimentos (plato_id, alimento_id) VALUES (?, ?)',
      [id, alimentoId]
    );
  }
}

export function deletePlato(id: number): void {
  db.runSync('DELETE FROM platos WHERE id = ?', [id]);
}

// --- HISTORIAL ---
export function getHistorial(): RegistroComidaDB[] {
  return db.getAllSync<RegistroComidaDB>(
    'SELECT * FROM historial_comidas ORDER BY fecha_hora DESC'
  );
}

export function insertRegistroComida(platoId: number, platoNombre: string): void {
  const fechaHora = new Date().toISOString();
  db.runSync(
    'INSERT INTO historial_comidas (plato_id, plato_nombre, fecha_hora) VALUES (?, ?, ?)',
    [platoId, platoNombre, fechaHora]
  );
}