export type TipoNutriente = 'macro' | 'micro';

export interface NutrienteDB {
  id: number;
  nombre: string;
  tipo: TipoNutriente;
}

export interface AlimentoNutriente {
  nutrienteId: number;
  nombre: string;
  tipo: TipoNutriente;
  gramos: number;
}

export interface AlimentoDB {
  id: number;
  nombre: string;
  calorias: number;
  nutrientes: AlimentoNutriente[];
}

export type AlimentoInput = {
  nombre: string;
  calorias: number;
  nutrientes: AlimentoNutriente[];
};

export interface PlatoAlimentoInput {
  alimentoId: number;
  cantidad: number;
}

export interface PlatoDB {
  id: number;
  nombre: string;
  alimentos: PlatoAlimentoInput[];
}

export interface RegistroComidaDB {
  id: number;
  plato_id: number | null;
  plato_nombre: string;
  fecha_hora: string;
  fecha_local: string | null;
  calorias_total: number | null;
}