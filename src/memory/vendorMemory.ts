import { db } from "../db.js";

export function recallVendorMemory(vendor: string) {
  return db.prepare(
    "SELECT * FROM vendor_memory WHERE vendor=?"
  ).all(vendor);
}

export function storeVendorMemory(
  vendor: string,
  key: string,
  value: string,
  confidence: number
) {
  db.prepare(`
    INSERT INTO vendor_memory VALUES (?, ?, ?, ?, ?)
  `).run(vendor, key, value, confidence, new Date().toISOString());
}
