import invoices from "../data/invoices_extracted.json";
import corrections from "../data/human_corrections.json";
import { recall } from "../src/engine/recall.js";
import { applyMemory } from "../src/engine/apply.js";
import { decide } from "../src/engine/decide.js";
import { learn } from "../src/engine/learn.js";

console.log("=".repeat(80));
console.log("🚀 Flowbit Memory Agent - Learning Over Time Demo");
console.log("=".repeat(80));

// Process invoices and demonstrate learning
const processedInvoices: any[] = [];

for (const inv of invoices) {
  const audit: any[] = [];
  
  // Recall memories (including duplicate check)
  const memories = recall(inv, audit, processedInvoices);
  
  // Apply memory-based corrections
  const result = applyMemory(inv, memories, audit);
  const proposed = result.corrections;
  const reasoning = result.reasoning;
  
  // Decide if human review is needed
  const needsReview = decide(inv.confidence, proposed, audit);
  
  // Find human correction if available
  const human = corrections.find(c => c.invoiceId === inv.invoiceId);
  
  // Learn from human feedback (if available)
  const updates = human ? learn(inv, human, audit) : [];
  
  // Build output
  const output = {
    normalizedInvoice: inv.fields,
    proposedCorrections: proposed,
    requiresHumanReview: needsReview,
    reasoning: reasoning || (memories.length > 0 
      ? `Applied ${memories.length} vendor memory pattern(s) with caution due to low confidence`
      : "No vendor memory patterns available; using pattern detection"),
    confidenceScore: inv.confidence,
    memoryUpdates: updates,
    auditTrail: audit
  };
  
  console.log(`\n📄 Invoice: ${inv.invoiceId} (${inv.vendor})`);
  console.log(JSON.stringify(output, null, 2));
  
  // Track processed invoices for duplicate detection
  processedInvoices.push(inv);
  
  // If we learned something, show that the next invoice from same vendor will benefit
  if (updates.length > 0) {
    console.log(`\n✨ Learned: ${updates.join(", ")}`);
    console.log(`   → Next invoice from ${inv.vendor} will use this memory`);
  }
}

console.log("\n" + "=".repeat(80));
console.log("✅ Demo Complete - Memory has been learned and applied over time");
console.log("=".repeat(80));
