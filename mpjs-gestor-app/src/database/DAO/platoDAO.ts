import { getDb } from '@/database/db';

export interface PlatoRow {
  id: number;
  nombre: string;
}

export interface PlatoAlimentoRow {
  plato_id: number;
  alimento_id: number;
  cantidad: number;
}

export const PlatoDAO = {
  async findAll(): Promise<PlatoRow[]> {
    const db = await getDb();
    return db.getAllAsync<PlatoRow>(
      'SELECT id, nombre FROM platos ORDER BY nombre COLLATE NOCASE ASC'
    );
  },

  async findAllAlimentosRelacionados(): Promise<PlatoAlimentoRow[]> {
    const db = await getDb();
    return db.getAllAsync<PlatoAlimentoRow>(
      'SELECT plato_id, alimento_id, cantidad FROM plato_alimentos'
    );
  },

  async insert(nombre: string): Promise<number> {
    const db = await getDb();
    const res = await db.runAsync('INSERT INTO platos (nombre) VALUES (?)', [nombre]);
    return res.lastInsertRowId;
  },

  async update(id: number, nombre: string): Promise<void> {
    const db = await getDb();
    await db.runAsync('UPDATE platos SET nombre = ? WHERE id = ?', [nombre, id]);
  },

  async remove(id: number): Promise<void> {
    const db = await getDb();
    await db.runAsync('DELETE FROM platos WHERE id = ?', [id]);
  },

  async insertAlimento(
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
};
