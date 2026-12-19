import { AlimentoNutriente } from '@/types/databaseTypes/alimentacion.types';
import { getDb } from '@/database/db';

export interface AlimentoRow {
  id: number;
  nombre: string;
  calorias: number;
}

export interface AlimentoNutrienteRow extends AlimentoNutriente {
  alimentoId: number;
}

export const AlimentoDAO = {
  async findAll(): Promise<AlimentoRow[]> {
    const db = await getDb();
    return db.getAllAsync<AlimentoRow>(
      'SELECT id, nombre, calorias FROM alimentos ORDER BY nombre COLLATE NOCASE ASC'
    );
  },

  async findAllNutrientesRelacionados(): Promise<AlimentoNutrienteRow[]> {
    const db = await getDb();
    return db.getAllAsync<AlimentoNutrienteRow>(
      `SELECT an.alimento_id AS alimentoId,
              n.id AS nutrienteId,
              n.nombre,
              n.tipo,
              an.gramos
       FROM alimento_nutrientes an
       JOIN nutrientes n ON n.id = an.nutriente_id
       ORDER BY n.tipo ASC, n.nombre COLLATE NOCASE ASC`
    );
  },

  async insert(nombre: string, calorias: number): Promise<number> {
    const db = await getDb();
    const res = await db.runAsync(
      'INSERT INTO alimentos (nombre, calorias) VALUES (?, ?)',
      [nombre, calorias]
    );
    return res.lastInsertRowId;
  },

  async update(id: number, nombre: string, calorias: number): Promise<void> {
    const db = await getDb();
    await db.runAsync(
      'UPDATE alimentos SET nombre = ?, calorias = ? WHERE id = ?',
      [nombre, calorias, id]
    );
  },

  async remove(id: number): Promise<void> {
    const db = await getDb();
    await db.runAsync('DELETE FROM alimentos WHERE id = ?', [id]);
  },

  async upsertNutriente(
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
};
