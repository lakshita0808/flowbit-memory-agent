import { recallVendorMemory } from "../memory/vendorMemory.js";
import { checkDuplicate } from "../memory/resolutionMemory.js";

export function recall(invoice: any, audit: any[], allInvoices: any[] = []) {
  const memories = recallVendorMemory(invoice.vendor);
  
  // Check for duplicates
  const duplicate = checkDuplicate(invoice, allInvoices);
  if (duplicate) {
    audit.push({
      step: "recall",
      timestamp: new Date().toISOString(),
      details: `Potential duplicate detected: ${duplicate.invoiceId} (same vendor, invoice number, and close dates)`
    });
  }

  audit.push({
    step: "recall",
    timestamp: new Date().toISOString(),
    details: `Found ${memories.length} vendor memories${duplicate ? "; duplicate flag raised" : ""}`
  });
  
  return memories;
}
