import { storeVendorMemory } from "../memory/vendorMemory.js";
import { storeResolution } from "../memory/resolutionMemory.js";

export function learn(invoice: any, human: any, audit: any[]) {
  const updates: string[] = [];

  for (const c of human.corrections) {
    if (c.field === "serviceDate") {
      storeVendorMemory(
        invoice.vendor,
        "serviceDate",
        "Leistungsdatum",
        0.9
      );
      updates.push("Learned serviceDate mapping from Leistungsdatum");
    } else if (c.field === "poNumber") {
      storeVendorMemory(
        invoice.vendor,
        "poMatching",
        "matchByVendorDateAndItems",
        0.85
      );
      updates.push(`Learned PO matching pattern (matched to ${c.to})`);
    } else if (c.field === "grossTotal" || c.field === "taxTotal") {
      storeVendorMemory(
        invoice.vendor,
        "vatIncluded",
        "recalculateFromGross",
        0.9
      );
      updates.push("Learned VAT-included pattern (recalculate tax from gross)");
    } else if (c.field === "currency") {
      storeVendorMemory(
        invoice.vendor,
        "currencyExtraction",
        "extractFromRawText",
        0.8
      );
      updates.push(`Learned currency extraction pattern (${c.to})`);
    } else if (c.field === "discountTerms") {
      storeVendorMemory(
        invoice.vendor,
        "discountTerms",
        "extractSkontoFromRawText",
        0.85
      );
      updates.push("Learned discount terms extraction pattern");
    } else if (c.field.startsWith("lineItems") && c.field.includes("sku")) {
      const description = invoice.fields.lineItems?.[0]?.description || "freight";
      storeVendorMemory(
        invoice.vendor,
        "skuMapping",
        `${description} → ${c.to}`,
        0.8
      );
      updates.push(`Learned SKU mapping: ${description} → ${c.to}`);
    }
  }

  // Store resolution decision
  if (human.finalDecision) {
    storeResolution(invoice.invoiceId, human.finalDecision);
  }

  audit.push({
    step: "learn",
    timestamp: new Date().toISOString(),
    details: updates.join("; ") || "No new patterns learned"
  });

  return updates;
}
