import {
  deleteAlimento,
  deletePlato,
  getAlimentos,
  getHistorial,
  getPlatos,
  insertAlimento,
  insertPlato,
  insertRegistroComida,
  updateAlimento,
  updatePlato,
} from '@/database/alimentacionRepository';
import { initDatabase } from '@/database/db';
import { AlimentoDB, PlatoDB, RegistroComidaDB } from '@/types/databaseTypes/alimentacion.types';
import React, { createContext, useContext, useEffect, useState } from 'react';

interface AlimentacionContextType {
  alimentos: AlimentoDB[];
  platos: PlatoDB[];
  historial: RegistroComidaDB[];
  agregarAlimento: (nombre: string) => Promise<void>;
  editarAlimento: (id: number, nombre: string) => Promise<void>;
  eliminarAlimento: (id: number) => Promise<void>;
  agregarPlato: (nombre: string, alimentosIds: number[]) => Promise<void>;
  editarPlato: (id: number, nombre: string, alimentosIds: number[]) => Promise<void>;
  eliminarPlato: (id: number) => Promise<void>;
  registrarComida: (plato: PlatoDB) => Promise<void>;
}

const AlimentacionContext = createContext<AlimentacionContextType | undefined>(undefined);

export function AlimentacionProvider({ children }: { children: React.ReactNode }) {
  const [alimentos, setAlimentos] = useState<AlimentoDB[]>([]);
  const [platos, setPlatos] = useState<PlatoDB[]>([]);
  const [historial, setHistorial] = useState<RegistroComidaDB[]>([]);

  const recargarTodo = async () => {
    setAlimentos(await getAlimentos());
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

  // --- ALIMENTOS ---
  const agregarAlimento = async (nombre: string) => {
    await insertAlimento(nombre);
    setAlimentos(await getAlimentos());
  };

  const editarAlimento = async (id: number, nombre: string) => {
    await updateAlimento(id, nombre);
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
        platos,
        historial,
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