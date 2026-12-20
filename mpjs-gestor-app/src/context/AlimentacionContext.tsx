import {
  AlimentoService,
  HistorialService,
  NutrienteService,
  PlatoService,
} from '@/database/service';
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
import {
  calcularCaloriasPlato,
  crearMapaAlimentos,
  crearMapaPlatos,
} from '@/utils/nutricion';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

interface AlimentacionContextType {
  alimentos: AlimentoDB[];
  alimentosMap: Map<number, AlimentoDB>;
  nutrientes: NutrienteDB[];
  platos: PlatoDB[];
  platosMap: Map<number, PlatoDB>;
  historial: RegistroComidaDB[];
  cargando: boolean;
  error: string | null;
  recargarTodo: () => Promise<void>;
  agregarNutriente: (nombre: string, tipo: TipoNutriente) => Promise<NutrienteDB>;
  agregarAlimento: (alimento: AlimentoInput) => Promise<void>;
  editarAlimento: (id: number, alimento: AlimentoInput) => Promise<void>;
  eliminarAlimento: (id: number) => Promise<void>;
  agregarPlato: (nombre: string, alimentos: PlatoAlimentoInput[]) => Promise<void>;
  editarPlato: (id: number, nombre: string, alimentos: PlatoAlimentoInput[]) => Promise<void>;
  eliminarPlato: (id: number) => Promise<void>;
  registrarComida: (plato: PlatoDB) => Promise<void>;
}

const AlimentacionContext = createContext<AlimentacionContextType | undefined>(undefined);

const extraerMensajeError = (err: unknown): string => {
  if (err instanceof Error && err.message) return err.message;
  return 'Ocurrió un error inesperado con la base de datos.';
};

export function AlimentacionProvider({ children }: { children: React.ReactNode }) {
  const [alimentos, setAlimentos] = useState<AlimentoDB[]>([]);
  const [nutrientes, setNutrientes] = useState<NutrienteDB[]>([]);
  const [platos, setPlatos] = useState<PlatoDB[]>([]);
  const [historial, setHistorial] = useState<RegistroComidaDB[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const alimentosMap = useMemo(() => crearMapaAlimentos(alimentos), [alimentos]);
  const platosMap = useMemo(() => crearMapaPlatos(platos), [platos]);

  const recargarTodo = useCallback(async () => {
    const [listaAlimentos, listaNutrientes, listaPlatos, listaHistorial] =
      await Promise.all([
        AlimentoService.getAll(),
        NutrienteService.getAll(),
        PlatoService.getAll(),
        HistorialService.getAll(),
      ]);
    setAlimentos(listaAlimentos);
    setNutrientes(listaNutrientes);
    setPlatos(listaPlatos);
    setHistorial(listaHistorial);
  }, []);

  useEffect(() => {
    let activo = true;
    const iniciar = async () => {
      try {
        setCargando(true);
        setError(null);
        await initDatabase();
        if (activo) {
          await recargarTodo();
        }
      } catch (err) {
        if (activo) {
          setError(extraerMensajeError(err));
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    };
    iniciar();
    return () => {
      activo = false;
    };
  }, [recargarTodo]);

  const ejecutar = useCallback(async <T,>(accion: () => Promise<T>): Promise<T> => {
    try {
      setError(null);
      return await accion();
    } catch (err) {
      const mensaje = extraerMensajeError(err);
      setError(mensaje);
      throw err;
    }
  }, []);

  // --- NUTRIENTES ---
  const agregarNutriente = useCallback(
    (nombre: string, tipo: TipoNutriente) =>
      ejecutar(async () => {
        const nutriente = await NutrienteService.crear(nombre, tipo);
        setNutrientes(await NutrienteService.getAll());
        return nutriente;
      }),
    [ejecutar]
  );

  // --- ALIMENTOS ---
  const agregarAlimento = useCallback(
    (alimento: AlimentoInput) =>
      ejecutar(async () => {
        await AlimentoService.crear(alimento);
        setAlimentos(await AlimentoService.getAll());
      }),
    [ejecutar]
  );

  const editarAlimento = useCallback(
    (id: number, alimento: AlimentoInput) =>
      ejecutar(async () => {
        await AlimentoService.actualizar(id, alimento);
        setAlimentos(await AlimentoService.getAll());
      }),
    [ejecutar]
  );

  const eliminarAlimento = useCallback(
    (id: number) =>
      ejecutar(async () => {
        await AlimentoService.eliminar(id);
        const [listaAlimentos, listaPlatos] = await Promise.all([
          AlimentoService.getAll(),
          PlatoService.getAll(),
        ]);
        setAlimentos(listaAlimentos);
        setPlatos(listaPlatos);
      }),
    [ejecutar]
  );

  // --- PLATOS ---
  const agregarPlato = useCallback(
    (nombre: string, alimentosPlato: PlatoAlimentoInput[]) =>
      ejecutar(async () => {
        await PlatoService.crear(nombre, alimentosPlato);
        setPlatos(await PlatoService.getAll());
      }),
    [ejecutar]
  );

  const editarPlato = useCallback(
    (id: number, nombre: string, alimentosPlato: PlatoAlimentoInput[]) =>
      ejecutar(async () => {
        await PlatoService.actualizar(id, nombre, alimentosPlato);
        setPlatos(await PlatoService.getAll());
      }),
    [ejecutar]
  );

  const eliminarPlato = useCallback(
    (id: number) =>
      ejecutar(async () => {
        await PlatoService.eliminar(id);
        const [listaPlatos, listaHistorial] = await Promise.all([
          PlatoService.getAll(),
          HistorialService.getAll(),
        ]);
        setPlatos(listaPlatos);
        setHistorial(listaHistorial);
      }),
    [ejecutar]
  );

  // --- HISTORIAL ---
  const registrarComida = useCallback(
    (plato: PlatoDB) =>
      ejecutar(async () => {
        const caloriasTotal = calcularCaloriasPlato(plato, alimentosMap);
        await HistorialService.registrarComida(plato.id, plato.nombre, caloriasTotal);
        setHistorial(await HistorialService.getAll());
      }),
    [alimentosMap, ejecutar]
  );

  const value = useMemo(
    () => ({
      alimentos,
      alimentosMap,
      nutrientes,
      platos,
      platosMap,
      historial,
      cargando,
      error,
      recargarTodo,
      agregarNutriente,
      agregarAlimento,
      editarAlimento,
      eliminarAlimento,
      agregarPlato,
      editarPlato,
      eliminarPlato,
      registrarComida,
    }),
    [
      alimentos,
      alimentosMap,
      nutrientes,
      platos,
      platosMap,
      historial,
      cargando,
      error,
      recargarTodo,
      agregarNutriente,
      agregarAlimento,
      editarAlimento,
      eliminarAlimento,
      agregarPlato,
      editarPlato,
      eliminarPlato,
      registrarComida,
    ]
  );

  return (
    <AlimentacionContext.Provider value={value}>{children}</AlimentacionContext.Provider>
  );
}

export function useAlimentacion() {
  const context = useContext(AlimentacionContext);
  if (!context) {
    throw new Error('useAlimentacion debe usarse dentro de AlimentacionProvider');
  }
  return context;
}
