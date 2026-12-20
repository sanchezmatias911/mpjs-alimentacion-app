import { NutrienteDAO } from '@/database/DAO';
import { NutrienteDB, TipoNutriente } from '@/types/databaseTypes/alimentacion.types';

export const NutrienteService = {
  async getAll(): Promise<NutrienteDB[]> {
    return NutrienteDAO.findAll();
  },

  async crear(nombre: string, tipo: TipoNutriente): Promise<NutrienteDB> {
    const limpio = nombre.trim();
    if (!limpio) {
      throw new Error('El nombre del nutriente no puede estar vacío.');
    }

    const existente = await NutrienteDAO.findByNombre(limpio);
    if (existente) return existente;

    const insertedId = await NutrienteDAO.insert(limpio, tipo);
    if (insertedId) {
      return { id: insertedId, nombre: limpio, tipo };
    }

    const retry = await NutrienteDAO.findByNombre(limpio);
    if (!retry) {
      throw new Error(`No se pudo obtener el nutriente "${limpio}"`);
    }
    return retry;
  },
};
