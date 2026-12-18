export interface NutrienteDB {
  id: number;
  nombre: string; 
  unidad: string; 
}

export interface AlimentoNutriente {
  nutrienteId: number;
  nombre?: string;
  unidad?: string;
  cantidad: number; 
}

export interface AlimentoDB {
  id: number;
  nombre: string;
  cantidad: string; 
  calorias: number;
  nutrientes: AlimentoNutriente[];
}

export type AlimentoInput = Omit<AlimentoDB, 'id'>;

export interface PlatoDB {
  id: number;
  nombre: string;
  alimentosIds: number[];
}

export interface RegistroComidaDB {
  id: number;
  plato_id: number | null;
  plato_nombre: string;
  fecha_hora: string;
}