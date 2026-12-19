import { AlimentacionDAO } from '@/database/alimentacionDAO';
import {
  AlimentoDB,
  AlimentoInput,
  NutrienteDB,
  PlatoAlimentoInput,
  PlatoDB,
  RegistroComidaDB,
  TipoNutriente,
} from '@/types/databaseTypes/alimentacion.types';

export const AlimentacionService = {
  // --- NUTRIENTES ---
  async getNutrientes(): Promise<NutrienteDB[]> {
    return AlimentacionDAO.findAllNutrientes();
  },

  async crearNutriente(nombre: string, tipo: TipoNutriente): Promise<number> {
    const limpio = nombre.trim();
    const insertedId = await AlimentacionDAO.insertNutriente(limpio, tipo);
    if (insertedId) return insertedId;

    const existente = await AlimentacionDAO.findNutrienteByNombre(limpio);
    if (!existente) {
      throw new Error(`No se pudo obtener el nutriente "${limpio}"`);
    }
    return existente.id;
  },

  // --- ALIMENTOS ---
  async getAlimentos(): Promise<AlimentoDB[]> {
    const alimentos = await AlimentacionDAO.findAllAlimentos();
    const result: AlimentoDB[] = [];

    for (const a of alimentos) {
      const nutrientes = await AlimentacionDAO.findNutrientesByAlimentoId(a.id);
      result.push({ ...a, nutrientes });
    }
    return result;
  },

  async crearAlimento(alimento: AlimentoInput): Promise<void> {
    const nombreLimpio = alimento.nombre.trim();
    const alimentoId = await AlimentacionDAO.insertAlimento(nombreLimpio, alimento.calorias);

    for (const n of alimento.nutrientes) {
      await AlimentacionDAO.upsertAlimentoNutriente(alimentoId, n.nutrienteId, n.gramos);
    }
  },

  async actualizarAlimento(id: number, alimento: AlimentoInput): Promise<void> {
    const nombreLimpio = alimento.nombre.trim();
    await AlimentacionDAO.updateAlimento(id, nombreLimpio, alimento.calorias);
    await AlimentacionDAO.deleteNutrientesByAlimentoId(id);

    for (const n of alimento.nutrientes) {
      await AlimentacionDAO.upsertAlimentoNutriente(id, n.nutrienteId, n.gramos);
    }
  },

  async eliminarAlimento(id: number): Promise<void> {
    await AlimentacionDAO.deleteAlimento(id);
  },

  // --- PLATOS ---
  async getPlatos(): Promise<PlatoDB[]> {
    const platos = await AlimentacionDAO.findAllPlatos();
    const result: PlatoDB[] = [];

    for (const p of platos) {
      const rel = await AlimentacionDAO.findAlimentosByPlatoId(p.id);
      result.push({
        ...p,
        alimentos: rel.map((r) => ({
          alimentoId: r.alimento_id,
          cantidad: r.cantidad ?? 1,
        })),
      });
    }
    return result;
  },

  async crearPlato(nombre: string, alimentos: PlatoAlimentoInput[]): Promise<void> {
    const platoId = await AlimentacionDAO.insertPlato(nombre.trim());
    for (const item of alimentos) {
      await AlimentacionDAO.insertPlatoAlimento(platoId, item.alimentoId, item.cantidad);
    }
  },

  async actualizarPlato(
    id: number,
    nombre: string,
    alimentos: PlatoAlimentoInput[]
  ): Promise<void> {
    await AlimentacionDAO.updatePlato(id, nombre.trim());
    await AlimentacionDAO.deleteAlimentosByPlatoId(id);

    for (const item of alimentos) {
      await AlimentacionDAO.insertPlatoAlimento(id, item.alimentoId, item.cantidad);
    }
  },

  async eliminarPlato(id: number): Promise<void> {
    await AlimentacionDAO.deletePlato(id);
  },

  // --- HISTORIAL ---
  async getHistorial(): Promise<RegistroComidaDB[]> {
    return AlimentacionDAO.findAllHistorial();
  },

  async registrarComida(platoId: number, platoNombre: string): Promise<void> {
    const fechaHora = new Date().toISOString();
    await AlimentacionDAO.insertRegistroComida(platoId, platoNombre, fechaHora);
  },

  async getHistorialPorFecha(fechaISO: string): Promise<RegistroComidaDB[]> {
    return AlimentacionDAO.findHistorialByFecha(fechaISO);
  },

  async getFechasConRegistros(): Promise<string[]> {
    return AlimentacionDAO.findFechasConRegistros();
  },
};