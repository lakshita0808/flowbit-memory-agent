# Demo Script for Video Recording

## 🎬 Step-by-Step Demo Script

### 1. Introduction (30 seconds)

**Say:**
> "Hello! This is a demonstration of the Flowbit Memory Agent - an intelligent invoice processing system that learns from human corrections and applies vendor-specific patterns to improve accuracy over time."

**Show:**
- Project directory structure
- README.md file

---

### 2. Setup & Fresh Start (1 minute)

**Say:**
> "Let me start by clearing the database to demonstrate a fresh learning cycle."

**Do:**
```bash
npm run clear-db
```

**Say:**
> "The database is now empty. The system will learn patterns as we process invoices."

---

### 3. Run the Demo - First Invoice (2 minutes)

**Say:**
> "Now I'll run the demo script which processes invoices sequentially and learns from human corrections."

**Do:**
```bash
npm run demo
```

**Say:**
> "Let's look at the first invoice - INV-A-001 from Supplier GmbH."

**Highlight in output:**
- `"Found 0 vendor memories"` - No prior knowledge
- `"Extracted serviceDate from rawText"` - Pattern detection
- `"requiresHumanReview": true` - Low confidence, needs review
- `"Learned serviceDate mapping from Leistungsdatum"` - Learning happened

**Say:**
> "The system detected the serviceDate pattern, flagged it for review, and learned from the human correction."

---

### 4. Show Learning in Action (2-3 minutes)

**Say:**
> "Now let's see the second invoice from the same vendor - INV-A-002."

**Highlight in output:**
- `"Found 1 vendor memories"` - Memory was recalled!
- `"Filled serviceDate from rawText using vendor memory pattern"` - Applied learned pattern
- `"Applied learned pattern: Leistungsdatum → serviceDate"` - Shows reasoning
- `"requiresHumanReview": false` - Auto-approved!
- `"confidenceScore": 0.82` - Higher confidence

**Say:**
> "Notice the improvement! The system now has memory for Supplier GmbH. It automatically applied the learned pattern, and the invoice was auto-approved with higher confidence. This demonstrates true learning over time."

---

### 5. Show Different Features (2-3 minutes)

**Say:**
> "Let me show you other features working on different vendors."

**Scroll to Parts AG invoice (INV-B-001):**

**Highlight:**
- `"VAT already included in total"` in rawText
- `"Recalculated tax/gross totals"` - VAT recalculation
- `"Learned VAT-included pattern"` - Learning

**Say:**
> "For Parts AG, the system detected that VAT is already included in the total and recalculated the tax and gross amounts accordingly."

**Scroll to Freight & Co invoice (INV-C-001):**

**Highlight:**
- `"Detected discount terms: 2% Skonto within 10 days"` - Skonto detection
- `"Mapped freight description to SKU FREIGHT"` - SKU mapping
- `"Learned discount terms extraction pattern"` - Learning

**Say:**
> "For Freight & Co, the system detected discount terms and mapped the transport description to the FREIGHT SKU."

---

### 6. Show PO Matching (1 minute)

**Say:**
> "The system also matches invoices to purchase orders."

**Highlight:**
- `"Matched to PO PO-A-050"` - PO matching
- `"vendor + date + item match"` - Matching criteria

**Say:**
> "Invoices are matched to purchase orders based on vendor, date within 30 days, and matching line items. The system only suggests a match if exactly one PO matches, ensuring high confidence."

---

### 7. Summary (30 seconds)

**Say:**
> "In summary, the Flowbit Memory Agent demonstrates:
> - Learning from human corrections
> - Applying learned patterns to future invoices
> - Improving confidence and auto-approval rates over time
> - Vendor-specific memory that prevents cross-contamination
> - Multiple intelligent features like PO matching, VAT recalculation, and SKU mapping"

**Show:**
- Final output summary
- Database file (optional: open with SQLite browser to show stored memories)

**Say:**
> "The system has successfully learned patterns for each vendor and will continue to improve as more invoices are processed. Thank you for watching!"

---

## 🎯 Key Points to Emphasize

1. **Learning Over Time**: Show the progression from no memory → learning → applying memory
2. **Confidence Improvement**: Highlight how confidence and auto-approval improve
3. **Vendor-Specific**: Explain that each vendor has separate memory
4. **Multiple Features**: Show PO matching, VAT recalculation, SKU mapping, etc.
5. **Audit Trail**: Mention that every action is logged

## ⏱️ Timing Guide

- Total video length: 8-10 minutes
- Introduction: 30 seconds
- Setup: 1 minute
- First invoice: 2 minutes
- Learning demonstration: 2-3 minutes
- Other features: 2-3 minutes
- Summary: 30 seconds

## 📝 Notes

- Speak clearly and at a moderate pace
- Pause to let viewers read the output
- Use cursor/highlighting to point at important parts
- If you make a mistake, just continue - you can edit later
- Keep the terminal font size readable (at least 14pt)

---

**Good luck with your recording! 🎥**

