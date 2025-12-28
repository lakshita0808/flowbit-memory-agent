import Database from "better-sqlite3";

export const db: Database.Database = new Database("memory.db");

db.exec(`
CREATE TABLE IF NOT EXISTS vendor_memory (
  vendor TEXT,
  key TEXT,
  value TEXT,
  confidence REAL,
  lastUpdated TEXT
);

CREATE TABLE IF NOT EXISTS correction_memory (
  pattern TEXT,
  action TEXT,
  confidence REAL,
  lastUpdated TEXT
);

CREATE TABLE IF NOT EXISTS resolution_memory (
  invoiceId TEXT,
  decision TEXT,
  timestamp TEXT
);
`);
