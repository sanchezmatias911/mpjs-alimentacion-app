import { AlimentoDAO } from '@/database/DAO';
import { getDb } from '@/database/db';
import {
  AlimentoDB,
  AlimentoInput,
  AlimentoNutriente,
} from '@/types/databaseTypes/alimentacion.types';

export const AlimentoService = {
  async getAll(): Promise<AlimentoDB[]> {
    const [alimentos, relaciones] = await Promise.all([
      AlimentoDAO.findAll(),
      AlimentoDAO.findAllNutrientesRelacionados(),
    ]);

    const nutrientesPorAlimento = new Map<number, AlimentoNutriente[]>();
    for (const row of relaciones) {
      const lista = nutrientesPorAlimento.get(row.alimentoId) ?? [];
      lista.push({
        nutrienteId: row.nutrienteId,
        nombre: row.nombre,
        tipo: row.tipo,
        gramos: row.gramos,
      });
      nutrientesPorAlimento.set(row.alimentoId, lista);
    }

    return alimentos.map((a) => ({
      ...a,
      nutrientes: nutrientesPorAlimento.get(a.id) ?? [],
    }));
  },

  async crear(alimento: AlimentoInput): Promise<void> {
    const nombreLimpio = alimento.nombre.trim();
    if (!nombreLimpio) {
      throw new Error('El nombre del alimento no puede estar vacío.');
    }
    const db = await getDb();
    await db.withTransactionAsync(async () => {
      const alimentoId = await AlimentoDAO.insert(nombreLimpio, alimento.calorias);
      for (const n of alimento.nutrientes) {
        if (n.gramos > 0) {
          await AlimentoDAO.upsertNutriente(alimentoId, n.nutrienteId, n.gramos);
        }
      }
    });
  },

  async actualizar(id: number, alimento: AlimentoInput): Promise<void> {
    const nombreLimpio = alimento.nombre.trim();
    if (!nombreLimpio) {
      throw new Error('El nombre del alimento no puede estar vacío.');
    }
    const db = await getDb();
    await db.withTransactionAsync(async () => {
      await AlimentoDAO.update(id, nombreLimpio, alimento.calorias);
      await AlimentoDAO.deleteNutrientesByAlimentoId(id);
      for (const n of alimento.nutrientes) {
        if (n.gramos > 0) {
          await AlimentoDAO.upsertNutriente(id, n.nutrienteId, n.gramos);
        }
      }
    });
  },

  async eliminar(id: number): Promise<void> {
    await AlimentoDAO.remove(id);
  },
};
