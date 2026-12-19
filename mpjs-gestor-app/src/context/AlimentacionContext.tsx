import { AlimentacionService } from '@/database/alimentacionService';
import { initDatabase } from '@/database/db';
import {
  AlimentoDB,
  AlimentoInput,
  NutrienteDB,
  PlatoAlimentoInput,
  PlatoDB,
  RegistroComidaDB,
  TipoNutriente,
} from '@/types/databaseTypes/alimentacion.types';
import React, { createContext, useContext, useEffect, useState } from 'react';

interface AlimentacionContextType {
  alimentos: AlimentoDB[];
  nutrientes: NutrienteDB[];
  platos: PlatoDB[];
  historial: RegistroComidaDB[];
  agregarNutriente: (nombre: string, tipo: TipoNutriente) => Promise<number>;
  agregarAlimento: (alimento: AlimentoInput) => Promise<void>;
  editarAlimento: (id: number, alimento: AlimentoInput) => Promise<void>;
  eliminarAlimento: (id: number) => Promise<void>;
  agregarPlato: (nombre: string, alimentos: PlatoAlimentoInput[]) => Promise<void>;
  editarPlato: (id: number, nombre: string, alimentos: PlatoAlimentoInput[]) => Promise<void>;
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
    setAlimentos(await AlimentacionService.getAlimentos());
    setNutrientes(await AlimentacionService.getNutrientes());
    setPlatos(await AlimentacionService.getPlatos());
    setHistorial(await AlimentacionService.getHistorial());
  };

  useEffect(() => {
    const iniciar = async () => {
      await initDatabase();
      await recargarTodo();
    };
    iniciar();
  }, []);

  // --- NUTRIENTES ---
  const agregarNutriente = async (nombre: string, tipo: TipoNutriente) => {
    const id = await AlimentacionService.crearNutriente(nombre, tipo);
    setNutrientes(await AlimentacionService.getNutrientes());
    return id;
  };

  // --- ALIMENTOS ---
  const agregarAlimento = async (alimento: AlimentoInput) => {
    await AlimentacionService.crearAlimento(alimento);
    setAlimentos(await AlimentacionService.getAlimentos());
  };

  const editarAlimento = async (id: number, alimento: AlimentoInput) => {
    await AlimentacionService.actualizarAlimento(id, alimento);
    setAlimentos(await AlimentacionService.getAlimentos());
  };

  const eliminarAlimento = async (id: number) => {
    await AlimentacionService.eliminarAlimento(id);
    setAlimentos(await AlimentacionService.getAlimentos());
    setPlatos(await AlimentacionService.getPlatos());
  };

  // --- PLATOS ---
  const agregarPlato = async (nombre: string, alimentos: PlatoAlimentoInput[]) => {
    await AlimentacionService.crearPlato(nombre, alimentos);
    setPlatos(await AlimentacionService.getPlatos());
  };

  const editarPlato = async (id: number, nombre: string, alimentos: PlatoAlimentoInput[]) => {
    await AlimentacionService.actualizarPlato(id, nombre, alimentos);
    setPlatos(await AlimentacionService.getPlatos());
  };

  const eliminarPlato = async (id: number) => {
    await AlimentacionService.eliminarPlato(id);
    setPlatos(await AlimentacionService.getPlatos());
  };

  // --- HISTORIAL ---
  const registrarComida = async (plato: PlatoDB) => {
    await AlimentacionService.registrarComida(plato.id, plato.nombre);
    setHistorial(await AlimentacionService.getHistorial());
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