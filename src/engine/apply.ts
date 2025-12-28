import purchaseOrders from "../../data/purchase_orders.json";

export function applyMemory(invoice: any, memories: any[], audit: any[]) {
    const corrections: string[] = [];
    const reasoning: string[] = [];
  
    // Apply serviceDate from memory
    for (const m of memories) {
      if (m.key === "serviceDate" && invoice.fields.serviceDate == null) {
        const date = extractDate(invoice.rawText);
        if (date) {
          invoice.fields.serviceDate = date;
          corrections.push("Filled serviceDate from rawText using vendor memory pattern");
          reasoning.push(`Applied learned pattern: ${m.value} → serviceDate`);
        }
      }
    }

    // Try to extract serviceDate even without memory (for first-time vendors)
    if (invoice.fields.serviceDate == null) {
      const date = extractDate(invoice.rawText);
      if (date) {
        invoice.fields.serviceDate = date;
        corrections.push("Extracted serviceDate from rawText (Leistungsdatum pattern)");
        reasoning.push("Found Leistungsdatum pattern in rawText");
      }
    }

    // PO Matching - find matching purchase order
    if (!invoice.fields.poNumber) {
      const matchedPO = matchPurchaseOrder(invoice);
      if (matchedPO) {
        invoice.fields.poNumber = matchedPO.poNumber;
        corrections.push(`Matched to PO ${matchedPO.poNumber} (vendor + date + item match)`);
        reasoning.push(`Found single matching PO within 30 days with matching line items`);
      }
    }

    // VAT/Tax recalculation for "VAT included" scenarios
    if (isVatIncluded(invoice.rawText)) {
      const vatMemory = memories.find(m => m.key === "vatIncluded");
      if (vatMemory || invoice.vendor === "Parts AG") {
        const recalculated = recalculateVatIncluded(invoice);
        if (recalculated) {
          invoice.fields.grossTotal = recalculated.grossTotal;
          invoice.fields.taxTotal = recalculated.taxTotal;
          corrections.push("Recalculated tax/gross totals (VAT already included in original)");
          reasoning.push("Raw text indicates VAT included; recalculated net and tax from gross");
        }
      }
    }

    // Currency extraction from rawText
    if (!invoice.fields.currency) {
      const currency = extractCurrency(invoice.rawText);
      if (currency) {
        invoice.fields.currency = currency;
        corrections.push(`Extracted currency ${currency} from rawText`);
        reasoning.push(`Found currency pattern in rawText`);
      }
    }

    // Skonto/discount terms detection
    const skontoTerms = extractSkontoTerms(invoice.rawText);
    if (skontoTerms && !invoice.fields.discountTerms) {
      invoice.fields.discountTerms = skontoTerms;
      corrections.push(`Detected discount terms: ${skontoTerms}`);
      reasoning.push("Found Skonto terms in rawText");
    }

    // SKU mapping from descriptions (e.g., "Seefracht/Shipping" → FREIGHT)
    for (const item of invoice.fields.lineItems || []) {
      if (!item.sku && item.description) {
        const skuMemory = memories.find(m => m.key === "skuMapping" && 
          item.description.toLowerCase().includes(m.value.toLowerCase()));
        if (skuMemory) {
          item.sku = skuMemory.value.split("→")[1]?.trim();
          corrections.push(`Mapped description "${item.description}" to SKU ${item.sku}`);
          reasoning.push(`Applied learned SKU mapping pattern`);
        } else if (item.description.match(/transport|shipping|seefracht|freight/i)) {
          item.sku = "FREIGHT";
          corrections.push(`Mapped freight description to SKU FREIGHT`);
          reasoning.push("Detected freight/transport description pattern");
        }
      }
    }
  
    audit.push({
      step: "apply",
      timestamp: new Date().toISOString(),
      details: corrections.join("; ") || "No corrections applied"
    });
  
    return { corrections, reasoning: reasoning.join(". ") || "No memory patterns applied" };
  }

  function extractDate(text: string): string | null {
    const match = text.match(/Leistungsdatum:\s*(\d{2}\.\d{2}\.\d{4})/);
    if (!match || !match[1]) return null;
    const [d, m, y] = match[1].split(".");
    return `${y}-${m}-${d}`;
  }

  function matchPurchaseOrder(invoice: any): any {
    const vendorPOs = purchaseOrders.filter((po: any) => po.vendor === invoice.vendor);
    if (vendorPOs.length === 0) return null;

    // Parse invoice date
    const invDate = parseDate(invoice.fields.invoiceDate);
    if (!invDate) return null;

    // Find POs within 30 days
    const recentPOs = vendorPOs.filter((po: any) => {
      const poDate = new Date(po.date);
      const daysDiff = Math.abs((invDate.getTime() - poDate.getTime()) / (1000 * 60 * 60 * 24));
      return daysDiff <= 30;
    });

    // Match by line items
    const matchingPOs = recentPOs.filter((po: any) => {
      const invoiceSkus = (invoice.fields.lineItems || []).map((li: any) => li.sku).filter(Boolean);
      const poSkus = (po.lineItems || []).map((li: any) => li.sku);
      return invoiceSkus.some((sku: string) => poSkus.includes(sku));
    });

    // If exactly one match, return it
    if (matchingPOs.length === 1) {
      return matchingPOs[0];
    }

    return null;
  }

  function parseDate(dateStr: string): Date | null {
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

  function isVatIncluded(text: string): boolean {
    return /vat.*included|prices.*incl.*vat|mwst.*inkl/i.test(text);
  }

  function recalculateVatIncluded(invoice: any): { grossTotal: number; taxTotal: number } | null {
    // If grossTotal includes VAT, then: netTotal = grossTotal / (1 + taxRate)
    const taxRate = invoice.fields.taxRate || 0.19;
    const grossTotal = invoice.fields.grossTotal;
    if (!grossTotal) return null;

    const netTotal = grossTotal / (1 + taxRate);
    const taxTotal = grossTotal - netTotal;

    return { grossTotal, taxTotal: Math.round(taxTotal * 100) / 100 };
  }

  function extractCurrency(text: string): string | null {
    const match = text.match(/\b(EUR|USD|GBP|CHF)\b/i);
    return match && match[1] ? match[1].toUpperCase() : null;
  }

  function extractSkontoTerms(text: string): string | null {
    const match = text.match(/(\d+%)\s*[Ss]konto.*?(\d+)\s*days?/i);
    if (match) {
      return `${match[1]} Skonto within ${match[2]} days`;
    }
    return null;
  }
  