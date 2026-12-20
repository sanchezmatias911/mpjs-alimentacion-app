import { getLocalDateKeyFromISO } from '@/utils/fecha';
import * as SQLite from 'expo-sqlite';

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

export async function getDb(): Promise<SQLite.SQLiteDatabase> {
  if (!dbPromise) {
    dbPromise = SQLite.openDatabaseAsync('gestor.db').catch((error) => {
      dbPromise = null;
      throw error;
    });
  }
  return dbPromise;
}

async function addColumnIfMissing(
  db: SQLite.SQLiteDatabase,
  table: string,
  column: string,
  definition: string
): Promise<void> {
  const columns = await db.getAllAsync<{ name: string }>(`PRAGMA table_info(${table})`);
  const exists = columns.some((c) => c.name === column);
  if (!exists) {
    await db.execAsync(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition};`);
  }
}

export async function initDatabase(): Promise<void> {
  const db = await getDb();
  await db.execAsync(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS alimentos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      cantidad TEXT NOT NULL DEFAULT '',
      peso TEXT NOT NULL DEFAULT '',
      calorias INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS nutrientes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL UNIQUE,
      tipo TEXT NOT NULL DEFAULT 'macro'
    );

    CREATE TABLE IF NOT EXISTS alimento_nutrientes (
      alimento_id INTEGER NOT NULL,
      nutriente_id INTEGER NOT NULL,
      gramos REAL NOT NULL DEFAULT 0,
      PRIMARY KEY (alimento_id, nutriente_id),
      FOREIGN KEY (alimento_id) REFERENCES alimentos(id) ON DELETE CASCADE,
      FOREIGN KEY (nutriente_id) REFERENCES nutrientes(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS platos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS plato_alimentos (
      plato_id INTEGER NOT NULL,
      alimento_id INTEGER NOT NULL,
      cantidad REAL NOT NULL DEFAULT 1,
      PRIMARY KEY (plato_id, alimento_id),
      FOREIGN KEY (plato_id) REFERENCES platos(id) ON DELETE CASCADE,
      FOREIGN KEY (alimento_id) REFERENCES alimentos(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS historial_comidas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      plato_id INTEGER,
      plato_nombre TEXT NOT NULL,
      fecha_hora TEXT NOT NULL,
      fecha_local TEXT,
      calorias_total REAL,
      FOREIGN KEY (plato_id) REFERENCES platos(id) ON DELETE SET NULL
    );
  `);

  // Migraciones seguras para bases de datos existentes
  await addColumnIfMissing(db, 'alimentos', 'cantidad', "TEXT NOT NULL DEFAULT ''");
  await addColumnIfMissing(db, 'alimentos', 'peso', "TEXT NOT NULL DEFAULT ''");
  await addColumnIfMissing(db, 'alimentos', 'calorias', 'INTEGER NOT NULL DEFAULT 0');
  await addColumnIfMissing(db, 'plato_alimentos', 'cantidad', 'REAL NOT NULL DEFAULT 1');
  await addColumnIfMissing(db, 'nutrientes', 'tipo', "TEXT NOT NULL DEFAULT 'macro'");
  await addColumnIfMissing(db, 'alimento_nutrientes', 'gramos', 'REAL NOT NULL DEFAULT 0');
  await addColumnIfMissing(db, 'historial_comidas', 'fecha_local', 'TEXT');
  await addColumnIfMissing(db, 'historial_comidas', 'calorias_total', 'REAL');

  // Índice para acelerar consultas del historial por día
  await db.execAsync(
    'CREATE INDEX IF NOT EXISTS idx_historial_fecha_local ON historial_comidas(fecha_local);'
  );

  // Backfill de fecha_local para registros creados antes de esta migración
  const sinFechaLocal = await db.getAllAsync<{ id: number; fecha_hora: string }>(
    "SELECT id, fecha_hora FROM historial_comidas WHERE fecha_local IS NULL OR fecha_local = ''"
  );

  if (sinFechaLocal.length > 0) {
    await db.withTransactionAsync(async () => {
      for (const row of sinFechaLocal) {
        const fechaLocal = getLocalDateKeyFromISO(row.fecha_hora);
        await db.runAsync('UPDATE historial_comidas SET fecha_local = ? WHERE id = ?', [
          fechaLocal,
          row.id,
        ]);
      }
    });
  }
}
