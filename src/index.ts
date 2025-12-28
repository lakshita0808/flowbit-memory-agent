import invoices from "../data/invoices_extracted.json"
import corrections from "../data/human_corrections.json"

import { recall } from "./engine/recall.js"
import { applyMemory } from "./engine/apply.js"
import { decide } from "./engine/decide.js"
import { learn } from "./engine/learn.js"
import { auditLog } from "./utils/audit.js"

console.log("\n🚀 Flowbit Memory Agent Demo\n")

for (const invoice of invoices as any[]) {
  const audit: any[] = [];
  const learned = recall(invoice, audit, invoices as any[])
  const result = applyMemory(invoice, learned, audit)
  const applied = result.corrections
  const decision = decide(invoice.confidence, applied, audit)

  auditLog([
    `Invoice ${invoice.invoiceId}`,
    `Decision: ${decision ? "Requires Review" : "Auto-approved"}`,
    ...applied
  ])
}

console.log("\n📚 Learning from human feedback...\n")

for (const c of corrections as any[]) {
  const invoice = invoices.find((inv: any) => inv.invoiceId === c.invoiceId);
  if (invoice) {
    const audit: any[] = [];
    learn(invoice, c, audit);
  }
}

console.log("✅ Learning complete\n")
