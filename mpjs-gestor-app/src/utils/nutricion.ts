import {
  AlimentoDB,
  PlatoDB,
  RegistroComidaDB,
  TipoNutriente,
} from '@/types/databaseTypes/alimentacion.types';

export interface NutrienteResumen {
  nombre: string;
  tipo: TipoNutriente;
  total: number;
}

export interface DetalleAlimentoPlato {
  alimento: AlimentoDB;
  cantidad: number;
}

export interface ResumenPlato {
  detalleAlimentos: DetalleAlimentoPlato[];
  textoAlimentos: string;
  totalCalorias: number;
  macros: NutrienteResumen[];
  micros: NutrienteResumen[];
}

export function crearMapaAlimentos(alimentos: AlimentoDB[]): Map<number, AlimentoDB> {
  return new Map(alimentos.map((a) => [a.id, a]));
}

export function crearMapaPlatos(platos: PlatoDB[]): Map<number, PlatoDB> {
  return new Map(platos.map((p) => [p.id, p]));
}

export function calcularCaloriasPlato(
  plato: PlatoDB | undefined,
  alimentosMap: Map<number, AlimentoDB>
): number {
  if (!plato) return 0;
  return plato.alimentos.reduce((sum, item) => {
    const alimento = alimentosMap.get(item.alimentoId);
    return sum + (alimento?.calorias ?? 0) * item.cantidad;
  }, 0);
}

export function obtenerResumenPlato(
  plato: PlatoDB,
  alimentosMap: Map<number, AlimentoDB>
): ResumenPlato {
  const detalleAlimentos: DetalleAlimentoPlato[] = [];

  for (const item of plato.alimentos) {
    const alimento = alimentosMap.get(item.alimentoId);
    if (alimento) {
      detalleAlimentos.push({ alimento, cantidad: item.cantidad });
    }
  }

  const textoAlimentos = detalleAlimentos
    .map((x) => `${x.cantidad}x ${x.alimento.nombre}`)
    .join(', ');

  const totalCalorias = detalleAlimentos.reduce(
    (sum, x) => sum + (x.alimento.calorias ?? 0) * x.cantidad,
    0
  );

  const resumen = new Map<number, NutrienteResumen>();
  for (const { alimento, cantidad } of detalleAlimentos) {
    for (const n of alimento.nutrientes ?? []) {
      const aporte = n.gramos * cantidad;
      const actual = resumen.get(n.nutrienteId);
      if (actual) {
        actual.total += aporte;
      } else {
        resumen.set(n.nutrienteId, {
          nombre: n.nombre,
          tipo: n.tipo,
          total: aporte,
        });
      }
    }
  }

  const lista = Array.from(resumen.values());
  return {
    detalleAlimentos,
    textoAlimentos,
    totalCalorias,
    macros: lista.filter((n) => n.tipo === 'macro'),
    micros: lista.filter((n) => n.tipo === 'micro'),
  };
}

/**
 * Devuelve las calorías registradas para una comida.
 * Prioriza el snapshot `calorias_total`; para registros previos sin snapshot,
 * hace fallback al cálculo en vivo con el plato actual.
 */
export function calcularCaloriasRegistro(
  reg: RegistroComidaDB,
  platosMap: Map<number, PlatoDB>,
  alimentosMap: Map<number, AlimentoDB>
): number {
  if (reg.calorias_total !== null && reg.calorias_total !== undefined) {
    return reg.calorias_total;
  }
  if (!reg.plato_id) return 0;
  return calcularCaloriasPlato(platosMap.get(reg.plato_id), alimentosMap);
}

export function formatearKcal(valor: number): string {
  const redondeado = Math.round(valor * 10) / 10;
  return Number.isInteger(redondeado) ? redondeado.toString() : redondeado.toFixed(1);
}
