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
      calorias INTEGER NOT NULL DEFAULT 0
    );

    -- Catálogo de nutrientes (ej: Proteína en g, Hierro en mg)
    CREATE TABLE IF NOT EXISTS nutrientes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL UNIQUE,
      unidad TEXT NOT NULL DEFAULT 'g'
    );

    -- Relación: qué nutrientes aporta cada alimento y en qué cantidad
    CREATE TABLE IF NOT EXISTS alimento_nutrientes (
      alimento_id INTEGER NOT NULL,
      nutriente_id INTEGER NOT NULL,
      cantidad REAL NOT NULL DEFAULT 0,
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
}