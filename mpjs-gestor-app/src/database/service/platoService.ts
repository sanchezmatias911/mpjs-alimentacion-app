import { PlatoDAO } from '@/database/DAO';
import { getDb } from '@/database/db';
import { PlatoAlimentoInput, PlatoDB } from '@/types/databaseTypes/alimentacion.types';

export const PlatoService = {
  async getAll(): Promise<PlatoDB[]> {
    const [platos, relaciones] = await Promise.all([
      PlatoDAO.findAll(),
      PlatoDAO.findAllAlimentosRelacionados(),
    ]);

    const alimentosPorPlato = new Map<number, PlatoAlimentoInput[]>();
    for (const r of relaciones) {
      const lista = alimentosPorPlato.get(r.plato_id) ?? [];
      lista.push({
        alimentoId: r.alimento_id,
        cantidad: r.cantidad ?? 1,
      });
      alimentosPorPlato.set(r.plato_id, lista);
    }

    return platos.map((p) => ({
      ...p,
      alimentos: alimentosPorPlato.get(p.id) ?? [],
    }));
  },

  async crear(nombre: string, alimentos: PlatoAlimentoInput[]): Promise<void> {
    const nombreLimpio = nombre.trim();
    if (!nombreLimpio) {
      throw new Error('El nombre del plato no puede estar vacío.');
    }
    const validos = alimentos.filter((item) => item.cantidad > 0);
    const db = await getDb();
    await db.withTransactionAsync(async () => {
      const platoId = await PlatoDAO.insert(nombreLimpio);
      for (const item of validos) {
        await PlatoDAO.insertAlimento(platoId, item.alimentoId, item.cantidad);
      }
    });
  },

  async actualizar(
    id: number,
    nombre: string,
    alimentos: PlatoAlimentoInput[]
  ): Promise<void> {
    const nombreLimpio = nombre.trim();
    if (!nombreLimpio) {
      throw new Error('El nombre del plato no puede estar vacío.');
    }
    const validos = alimentos.filter((item) => item.cantidad > 0);
    const db = await getDb();
    await db.withTransactionAsync(async () => {
      await PlatoDAO.update(id, nombreLimpio);
      await PlatoDAO.deleteAlimentosByPlatoId(id);
      for (const item of validos) {
        await PlatoDAO.insertAlimento(id, item.alimentoId, item.cantidad);
      }
    });
  },

  async eliminar(id: number): Promise<void> {
    await PlatoDAO.remove(id);
  },
};
