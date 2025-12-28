import { db } from "../db.js";

export function recallCorrections() {
  return db.prepare("SELECT * FROM correction_memory").all();
}

export function reinforceCorrection(pattern: string, action: string) {
  db.prepare(`
    INSERT INTO correction_memory VALUES (?, ?, ?, ?)
  `).run(pattern, action, 0.6, new Date().toISOString());
}
