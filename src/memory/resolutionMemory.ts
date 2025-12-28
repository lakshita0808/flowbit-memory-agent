import { db } from "../db.js";

export function storeResolution(invoiceId: string, decision: string) {
  db.prepare(`
    INSERT INTO resolution_memory VALUES (?, ?, ?)
  `).run(invoiceId, decision, new Date().toISOString());
}

export function checkDuplicate(invoice: any, allInvoices: any[]): any | null {
  // Check for duplicates: same vendor + invoiceNumber + dates within 7 days
  const invoiceDate = parseInvoiceDate(invoice.fields.invoiceDate);
  if (!invoiceDate) return null;

  for (const other of allInvoices) {
    if (other.invoiceId === invoice.invoiceId) continue;
    
    if (other.vendor === invoice.vendor && 
        other.fields.invoiceNumber === invoice.fields.invoiceNumber) {
      const otherDate = parseInvoiceDate(other.fields.invoiceDate);
      if (otherDate) {
        const daysDiff = Math.abs((invoiceDate.getTime() - otherDate.getTime()) / (1000 * 60 * 60 * 24));
        if (daysDiff <= 7) {
          return other;
        }
      }
    }
  }
  return null;
}

function parseInvoiceDate(dateStr: string): Date | null {
  if (!dateStr) return null;
  // Try DD.MM.YYYY
  const match1 = dateStr.match(/(\d{2})\.(\d{2})\.(\d{4})/);
  if (match1 && match1[1] && match1[2] && match1[3]) {
    return new Date(parseInt(match1[3]), parseInt(match1[2]) - 1, parseInt(match1[1]));
  }
  // Try DD-MM-YYYY
  const match2 = dateStr.match(/(\d{2})-(\d{2})-(\d{4})/);
  if (match2 && match2[1] && match2[2] && match2[3]) {
    return new Date(parseInt(match2[3]), parseInt(match2[2]) - 1, parseInt(match2[1]));
  }
  return null;
}
