import { RegistroComidaDB } from '@/types/databaseTypes/alimentacion.types';
import { getDb } from '@/database/db';

export const HistorialDAO = {
  async findAll(): Promise<RegistroComidaDB[]> {
    const db = await getDb();
    return db.getAllAsync<RegistroComidaDB>(
      'SELECT id, plato_id, plato_nombre, fecha_hora, fecha_local, calorias_total FROM historial_comidas ORDER BY fecha_hora DESC'
    );
  },

  async insert(
    platoId: number,
    platoNombre: string,
    fechaHora: string,
    fechaLocal: string,
    caloriasTotal: number
  ): Promise<void> {
    const db = await getDb();
    await db.runAsync(
      'INSERT INTO historial_comidas (plato_id, plato_nombre, fecha_hora, fecha_local, calorias_total) VALUES (?, ?, ?, ?, ?)',
      [platoId, platoNombre, fechaHora, fechaLocal, caloriasTotal]
    );
  },

  async findByFecha(fechaLocal: string): Promise<RegistroComidaDB[]> {
    const db = await getDb();
    return db.getAllAsync<RegistroComidaDB>(
      `SELECT id, plato_id, plato_nombre, fecha_hora, fecha_local, calorias_total
       FROM historial_comidas
       WHERE COALESCE(NULLIF(fecha_local, ''), substr(fecha_hora, 1, 10)) = ?
       ORDER BY fecha_hora DESC`,
      [fechaLocal]
    );
  },

  async findFechasConRegistros(): Promise<string[]> {
    const db = await getDb();
    const rows = await db.getAllAsync<{ fecha: string }>(
      `SELECT DISTINCT COALESCE(NULLIF(fecha_local, ''), substr(fecha_hora, 1, 10)) AS fecha
       FROM historial_comidas
       ORDER BY fecha DESC`
    );
    return rows.map((r) => r.fecha);
  },
};
