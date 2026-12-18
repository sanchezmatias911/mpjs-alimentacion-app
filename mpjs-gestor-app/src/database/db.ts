import * as SQLite from 'expo-sqlite';

export const db = SQLite.openDatabaseSync('gestor.db');

export function initDatabase() {
  db.execSync(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS alimentos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL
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