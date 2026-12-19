import * as SQLite from 'expo-sqlite';

let dbInstance: SQLite.SQLiteDatabase | null = null;

export async function getDb(): Promise<SQLite.SQLiteDatabase> {
  if (!dbInstance) {
    dbInstance = await SQLite.openDatabaseAsync('gestor.db');
  }
  return dbInstance;
}

export async function initDatabase() {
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
      FOREIGN KEY (plato_id) REFERENCES platos(id) ON DELETE SET NULL
    );
  `);

  // Migraciones seguras para agregar columnas si la tabla ya existía
  try { await db.execAsync("ALTER TABLE alimentos ADD COLUMN cantidad TEXT NOT NULL DEFAULT '';"); } catch {}
  try { await db.execAsync("ALTER TABLE alimentos ADD COLUMN peso TEXT NOT NULL DEFAULT '';"); } catch {}
  try { await db.execAsync("ALTER TABLE alimentos ADD COLUMN calorias INTEGER NOT NULL DEFAULT 0;"); } catch {}
  try { await db.execAsync('ALTER TABLE plato_alimentos ADD COLUMN cantidad REAL NOT NULL DEFAULT 1;'); } catch {}
  try { await db.execAsync("ALTER TABLE nutrientes ADD COLUMN tipo TEXT NOT NULL DEFAULT 'macro';"); } catch {}
  try { await db.execAsync('ALTER TABLE alimento_nutrientes ADD COLUMN gramos REAL NOT NULL DEFAULT 0;'); } catch {}
}