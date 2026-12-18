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
  agregarAlimento: (nombre: string) => void;
  editarAlimento: (id: number, nombre: string) => void;
  eliminarAlimento: (id: number) => void;
  agregarPlato: (nombre: string, alimentosIds: number[]) => void;
  editarPlato: (id: number, nombre: string, alimentosIds: number[]) => void;
  eliminarPlato: (id: number) => void;
  registrarComida: (plato: PlatoDB) => void;
}

const AlimentacionContext = createContext<AlimentacionContextType | undefined>(undefined);

export function AlimentacionProvider({ children }: { children: React.ReactNode }) {
  const [alimentos, setAlimentos] = useState<AlimentoDB[]>([]);
  const [platos, setPlatos] = useState<PlatoDB[]>([]);
  const [historial, setHistorial] = useState<RegistroComidaDB[]>([]);

  const recargarTodo = () => {
    setAlimentos(getAlimentos());
    setPlatos(getPlatos());
    setHistorial(getHistorial());
  };

  useEffect(() => {
    initDatabase();
    recargarTodo();
  }, []);

  // --- ALIMENTOS ---
  const agregarAlimento = (nombre: string) => {
    insertAlimento(nombre);
    setAlimentos(getAlimentos());
  };

  const editarAlimento = (id: number, nombre: string) => {
    updateAlimento(id, nombre);
    setAlimentos(getAlimentos());
  };

  const eliminarAlimento = (id: number) => {
    deleteAlimento(id);
    setAlimentos(getAlimentos());
    setPlatos(getPlatos()); // Actualiza platos por ON DELETE CASCADE
  };

  // --- PLATOS ---
  const agregarPlato = (nombre: string, alimentosIds: number[]) => {
    insertPlato(nombre, alimentosIds);
    setPlatos(getPlatos());
  };

  const editarPlato = (id: number, nombre: string, alimentosIds: number[]) => {
    updatePlato(id, nombre, alimentosIds);
    setPlatos(getPlatos());
  };

  const eliminarPlato = (id: number) => {
    deletePlato(id);
    setPlatos(getPlatos());
  };

  // --- HISTORIAL ---
  const registrarComida = (plato: PlatoDB) => {
    insertRegistroComida(plato.id, plato.nombre);
    setHistorial(getHistorial());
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