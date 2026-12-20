import { HistorialDAO } from '@/database/DAO';
import { RegistroComidaDB } from '@/types/databaseTypes/alimentacion.types';
import { toLocalDateKey } from '@/utils/fecha';

export const HistorialService = {
  async getAll(): Promise<RegistroComidaDB[]> {
    return HistorialDAO.findAll();
  },

  async registrarComida(
    platoId: number,
    platoNombre: string,
    caloriasTotal: number
  ): Promise<void> {
    const ahora = new Date();
    const fechaHora = ahora.toISOString();
    const fechaLocal = toLocalDateKey(ahora);
    await HistorialDAO.insert(
      platoId,
      platoNombre,
      fechaHora,
      fechaLocal,
      caloriasTotal
    );
  },

  async getPorFecha(fechaLocal: string): Promise<RegistroComidaDB[]> {
    return HistorialDAO.findByFecha(fechaLocal);
  },

  async getFechasConRegistros(): Promise<string[]> {
    return HistorialDAO.findFechasConRegistros();
  },
};
