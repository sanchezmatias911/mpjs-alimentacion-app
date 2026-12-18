import {
  deleteAlimento,
  deletePlato,
  getAlimentos,
  getHistorial,
  getNutrientes,
  getPlatos,
  insertAlimento,
  insertNutriente,
  insertPlato,
  insertRegistroComida,
  updateAlimento,
  updatePlato,
} from '@/database/alimentacionRepository';
import { initDatabase } from '@/database/db';
import {
  AlimentoDB,
  AlimentoInput,
  NutrienteDB,
  PlatoDB,
  RegistroComidaDB,
} from '@/types/databaseTypes/alimentacion.types';
import React, { createContext, useContext, useEffect, useState } from 'react';

interface AlimentacionContextType {
  alimentos: AlimentoDB[];
  nutrientes: NutrienteDB[];
  platos: PlatoDB[];
  historial: RegistroComidaDB[];
  agregarNutriente: (nombre: string, unidad: string) => Promise<number>;
  agregarAlimento: (alimento: AlimentoInput) => Promise<void>;
  editarAlimento: (id: number, alimento: AlimentoInput) => Promise<void>;
  eliminarAlimento: (id: number) => Promise<void>;
  agregarPlato: (nombre: string, alimentosIds: number[]) => Promise<void>;
  editarPlato: (id: number, nombre: string, alimentosIds: number[]) => Promise<void>;
  eliminarPlato: (id: number) => Promise<void>;
  registrarComida: (plato: PlatoDB) => Promise<void>;
}

const AlimentacionContext = createContext<AlimentacionContextType | undefined>(undefined);

export function AlimentacionProvider({ children }: { children: React.ReactNode }) {
  const [alimentos, setAlimentos] = useState<AlimentoDB[]>([]);
  const [nutrientes, setNutrientes] = useState<NutrienteDB[]>([]);
  const [platos, setPlatos] = useState<PlatoDB[]>([]);
  const [historial, setHistorial] = useState<RegistroComidaDB[]>([]);

  const recargarTodo = async () => {
    setAlimentos(await getAlimentos());
    setNutrientes(await getNutrientes());
    setPlatos(await getPlatos());
    setHistorial(await getHistorial());
  };

  useEffect(() => {
    const iniciar = async () => {
      await initDatabase();
      await recargarTodo();
    };
    iniciar();
  }, []);

  // --- NUTRIENTES ---
  const agregarNutriente = async (nombre: string, unidad: string) => {
    const id = await insertNutriente(nombre, unidad);
    setNutrientes(await getNutrientes());
    return id;
  };

  // --- ALIMENTOS ---
  const agregarAlimento = async (alimento: AlimentoInput) => {
    await insertAlimento(alimento);
    setAlimentos(await getAlimentos());
  };

  const editarAlimento = async (id: number, alimento: AlimentoInput) => {
    await updateAlimento(id, alimento);
    setAlimentos(await getAlimentos());
  };

  const eliminarAlimento = async (id: number) => {
    await deleteAlimento(id);
    setAlimentos(await getAlimentos());
    setPlatos(await getPlatos());
  };

  // --- PLATOS ---
  const agregarPlato = async (nombre: string, alimentosIds: number[]) => {
    await insertPlato(nombre, alimentosIds);
    setPlatos(await getPlatos());
  };

  const editarPlato = async (id: number, nombre: string, alimentosIds: number[]) => {
    await updatePlato(id, nombre, alimentosIds);
    setPlatos(await getPlatos());
  };

  const eliminarPlato = async (id: number) => {
    await deletePlato(id);
    setPlatos(await getPlatos());
  };

  // --- HISTORIAL ---
  const registrarComida = async (plato: PlatoDB) => {
    await insertRegistroComida(plato.id, plato.nombre);
    setHistorial(await getHistorial());
  };

  return (
    <AlimentacionContext.Provider
      value={{
        alimentos,
        nutrientes,
        platos,
        historial,
        agregarNutriente,
        agregarAlimento,
        editarAlimento,
        eliminarAlimento,
        agregarPlato,
        editarPlato,
        eliminarPlato,
        registrarComida,
      }}
    >
      {children}
    </AlimentacionContext.Provider>
  );
}

export function useAlimentacion() {
  const context = useContext(AlimentacionContext);
  if (!context) {
    throw new Error('useAlimentacion debe usarse dentro de AlimentacionProvider');
  }
  return context;
}