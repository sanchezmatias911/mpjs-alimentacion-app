export interface NutrienteDB {
  id: number;
  nombre: string;
}

export interface AlimentoDB {
  id: number;
  nombre: string;
  calorias: number; // Calorías por 1 unidad/porción base
  nutrientes: NutrienteDB[];
}

export type AlimentoInput = {
  nombre: string;
  calorias: number;
  nutrientesIds: number[];
};

export interface PlatoAlimentoInput {
  alimentoId: number;
  cantidad: number; // Ej: 2 (bananas), 1.5, etc.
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
}