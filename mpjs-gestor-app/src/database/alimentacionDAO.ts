import {
  AlimentoNutriente,
  NutrienteDB,
  RegistroComidaDB,
  TipoNutriente,
} from '@/types/databaseTypes/alimentacion.types';
import { getDb } from './db';

export const AlimentacionDAO = {
  // --- NUTRIENTES ---
  async findAllNutrientes(): Promise<NutrienteDB[]> {
    const db = await getDb();
    return db.getAllAsync<NutrienteDB>(
      'SELECT id, nombre, tipo FROM nutrientes ORDER BY nombre ASC'
    );
  },

  async findNutrienteByNombre(nombre: string): Promise<NutrienteDB | null> {
    const db = await getDb();
    return db.getFirstAsync<NutrienteDB>(
      'SELECT id, nombre, tipo FROM nutrientes WHERE nombre = ?',
      [nombre]
    );
  },

  async insertNutriente(nombre: string, tipo: TipoNutriente): Promise<number> {
    const db = await getDb();
    const res = await db.runAsync(
      'INSERT OR IGNORE INTO nutrientes (nombre, tipo) VALUES (?, ?)',
      [nombre, tipo]
    );
    return res.lastInsertRowId;
  },

  // --- ALIMENTOS ---
  async findAllAlimentos(): Promise<{ id: number; nombre: string; calorias: number }[]> {
    const db = await getDb();
    return db.getAllAsync<{ id: number; nombre: string; calorias: number }>(
      'SELECT id, nombre, calorias FROM alimentos ORDER BY nombre ASC'
    );
  },

  async findNutrientesByAlimentoId(alimentoId: number): Promise<AlimentoNutriente[]> {
    const db = await getDb();
    return db.getAllAsync<AlimentoNutriente>(
      `SELECT n.id AS nutrienteId, n.nombre, n.tipo, an.gramos
       FROM alimento_nutrientes an
       JOIN nutrientes n ON n.id = an.nutriente_id
       WHERE an.alimento_id = ?
       ORDER BY n.tipo ASC, n.nombre ASC`,
      [alimentoId]
    );
  },

  async insertAlimento(nombre: string, calorias: number): Promise<number> {
    const db = await getDb();
    const res = await db.runAsync(
      'INSERT INTO alimentos (nombre, calorias) VALUES (?, ?)',
      [nombre, calorias]
    );
    return res.lastInsertRowId;
  },

  async updateAlimento(id: number, nombre: string, calorias: number): Promise<void> {
    const db = await getDb();
    await db.runAsync(
      'UPDATE alimentos SET nombre = ?, calorias = ? WHERE id = ?',
      [nombre, calorias, id]
    );
  },

  async deleteAlimento(id: number): Promise<void> {
    const db = await getDb();
    await db.runAsync('DELETE FROM alimentos WHERE id = ?', [id]);
  },

  async upsertAlimentoNutriente(
    alimentoId: number,
    nutrienteId: number,
    gramos: number
  ): Promise<void> {
    const db = await getDb();
    await db.runAsync(
      'INSERT OR REPLACE INTO alimento_nutrientes (alimento_id, nutriente_id, gramos) VALUES (?, ?, ?)',
      [alimentoId, nutrienteId, gramos]
    );
  },

  async deleteNutrientesByAlimentoId(alimentoId: number): Promise<void> {
    const db = await getDb();
    await db.runAsync('DELETE FROM alimento_nutrientes WHERE alimento_id = ?', [alimentoId]);
  },

  // --- PLATOS ---
  async findAllPlatos(): Promise<{ id: number; nombre: string }[]> {
    const db = await getDb();
    return db.getAllAsync<{ id: number; nombre: string }>(
      'SELECT id, nombre FROM platos ORDER BY nombre ASC'
    );
  },

  async findAlimentosByPlatoId(
    platoId: number
  ): Promise<{ alimento_id: number; cantidad: number }[]> {
    const db = await getDb();
    return db.getAllAsync<{ alimento_id: number; cantidad: number }>(
      'SELECT alimento_id, cantidad FROM plato_alimentos WHERE plato_id = ?',
      [platoId]
    );
  },

  async insertPlato(nombre: string): Promise<number> {
    const db = await getDb();
    const res = await db.runAsync('INSERT INTO platos (nombre) VALUES (?)', [nombre]);
    return res.lastInsertRowId;
  },

  async updatePlato(id: number, nombre: string): Promise<void> {
    const db = await getDb();
    await db.runAsync('UPDATE platos SET nombre = ? WHERE id = ?', [nombre, id]);
  },

  async deletePlato(id: number): Promise<void> {
    const db = await getDb();
    await db.runAsync('DELETE FROM platos WHERE id = ?', [id]);
  },

  async insertPlatoAlimento(
    platoId: number,
    alimentoId: number,
    cantidad: number
  ): Promise<void> {
    const db = await getDb();
    await db.runAsync(
      'INSERT INTO plato_alimentos (plato_id, alimento_id, cantidad) VALUES (?, ?, ?)',
      [platoId, alimentoId, cantidad]
    );
  },

  async deleteAlimentosByPlatoId(platoId: number): Promise<void> {
    const db = await getDb();
    await db.runAsync('DELETE FROM plato_alimentos WHERE plato_id = ?', [platoId]);
  },

  // --- HISTORIAL ---
  async findAllHistorial(): Promise<RegistroComidaDB[]> {
    const db = await getDb();
    return db.getAllAsync<RegistroComidaDB>(
      'SELECT * FROM historial_comidas ORDER BY fecha_hora DESC'
    );
  },

  async insertRegistroComida(
    platoId: number,
    platoNombre: string,
    fechaHora: string
  ): Promise<void> {
    const db = await getDb();
    await db.runAsync(
      'INSERT INTO historial_comidas (plato_id, plato_nombre, fecha_hora) VALUES (?, ?, ?)',
      [platoId, platoNombre, fechaHora]
    );
  },

  // Dentro de AlimentacionDAO:
async findHistorialByFecha(fechaISO: string): Promise<RegistroComidaDB[]> {
  const db = await getDb();
  // fechaISO tiene formato 'YYYY-MM-DD', ej: '2026-12-19'
  return db.getAllAsync<RegistroComidaDB>(
    `SELECT * FROM historial_comidas 
     WHERE substr(fecha_hora, 1, 10) = ? 
     ORDER BY fecha_hora DESC`,
    [fechaISO]
  );
},

async findFechasConRegistros(): Promise<string[]> {
  const db = await getDb();
  const rows = await db.getAllAsync<{ fecha: string }>(
    `SELECT DISTINCT substr(fecha_hora, 1, 10) AS fecha 
     FROM historial_comidas 
     ORDER BY fecha DESC`
  );
  return rows.map((r) => r.fecha);
},
};