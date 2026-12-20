import { NutrienteDB, TipoNutriente } from '@/types/databaseTypes/alimentacion.types';
import { getDb } from '@/database/db';

export const NutrienteDAO = {
  async findAll(): Promise<NutrienteDB[]> {
    const db = await getDb();
    return db.getAllAsync<NutrienteDB>(
      'SELECT id, nombre, tipo FROM nutrientes ORDER BY nombre COLLATE NOCASE ASC'
    );
  },

  async findByNombre(nombre: string): Promise<NutrienteDB | null> {
    const db = await getDb();
    return db.getFirstAsync<NutrienteDB>(
      'SELECT id, nombre, tipo FROM nutrientes WHERE nombre = ? COLLATE NOCASE',
      [nombre]
    );
  },

  async insert(nombre: string, tipo: TipoNutriente): Promise<number> {
    const db = await getDb();
    const res = await db.runAsync(
      'INSERT OR IGNORE INTO nutrientes (nombre, tipo) VALUES (?, ?)',
      [nombre, tipo]
    );
    return res.lastInsertRowId;
  },
};
