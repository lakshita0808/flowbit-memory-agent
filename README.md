# Flowbit Memory Agent

An intelligent invoice processing system that learns from human corrections and applies vendor-specific memory patterns to improve accuracy over time.

## 🎯 Overview

The Flowbit Memory Agent processes invoices and learns from human feedback to:
- Extract missing fields using vendor-specific patterns
- Match invoices to purchase orders
- Recalculate tax/gross totals when VAT is included
- Detect and apply discount terms
- Map product descriptions to SKUs
- Detect duplicate invoices
- Improve decision-making confidence over time

## 🏗️ Architecture & Design

### Core Components

#### 1. **Memory System** (`src/memory/`)
- **Vendor Memory**: Stores vendor-specific patterns (e.g., "Leistungsdatum" → serviceDate)
- **Correction Memory**: Tracks correction patterns for future application
- **Resolution Memory**: Stores decision outcomes for duplicate detection

#### 2. **Engine Pipeline** (`src/engine/`)

The system follows a 4-step pipeline:

```
Invoice → Recall → Apply → Decide → Learn
```

- **Recall** (`recall.ts`): Retrieves relevant vendor memories and checks for duplicates
- **Apply** (`apply.ts`): Applies learned patterns to fill missing fields:
  - Service date extraction from "Leistungsdatum"
  - PO matching by vendor, date, and line items
  - VAT recalculation for "VAT included" scenarios
  - Currency extraction from rawText
  - Skonto/discount terms detection
  - SKU mapping from descriptions
- **Decide** (`decide.ts`): Determines if human review is needed based on confidence
- **Learn** (`learn.ts`): Stores new patterns from human corrections

#### 3. **Data Storage**

Uses SQLite (`memory.db`) with three tables:
- `vendor_memory`: Vendor-specific field mappings
- `correction_memory`: Pattern-action pairs
- `resolution_memory`: Invoice decision history

### Design Principles

1. **Incremental Learning**: System learns from each human correction and applies it to future invoices
2. **Vendor-Specific Memory**: Patterns are stored per vendor to avoid cross-contamination
3. **Confidence-Based Decisions**: Low confidence scores trigger human review
4. **Audit Trail**: Every action is logged with timestamp and details
5. **Duplicate Prevention**: Detects and flags duplicate invoices before processing

## 📋 Key Features

### 1. Service Date Extraction
- Learns vendor-specific date field patterns (e.g., "Leistungsdatum" for Supplier GmbH)
- Extracts dates from rawText using learned patterns
- **Example**: After learning from INV-A-001, automatically fills serviceDate for all Supplier GmbH invoices

### 2. Purchase Order Matching
- Matches invoices to POs by:
  - Same vendor
  - Date within 30 days
  - Matching line item SKUs
- Only suggests match if exactly one PO matches (high confidence)

### 3. VAT/Tax Recalculation
- Detects "VAT included" patterns in rawText ("VAT already included", "Prices incl. VAT", "MwSt. inkl.")
- Recalculates net and tax totals from gross when VAT is included
- **Example**: Parts AG invoices with "VAT already included" trigger recalculation

### 4. Currency Extraction
- Extracts currency codes (EUR, USD, GBP, CHF) from rawText
- Learns vendor-specific currency patterns

### 5. Discount Terms Detection
- Detects Skonto terms (e.g., "2% Skonto if paid within 10 days")
- Stores as structured `discountTerms` field

### 6. SKU Mapping
- Maps product descriptions to SKUs
- **Example**: "Transport charges", "Seefracht/Shipping" → "FREIGHT"
- Learns vendor-specific description-to-SKU mappings

### 7. Duplicate Detection
- Flags duplicates based on:
  - Same vendor
  - Same invoice number
  - Dates within 7 days
- Prevents contradictory memory creation

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- npm

### Installation

```bash
# Install dependencies
npm install

# Clear database (optional, for fresh start)
npm run clear-db
```

### Running the Demo

```bash
# Run the demo showing learning over time
npm run demo

# Or run the main index script
npm start
```

## 📊 Output Format

For each invoice, the system outputs:

```json
{
  "normalizedInvoice": {
    "invoiceNumber": "...",
    "serviceDate": "...",
    "poNumber": "...",
    // ... other fields
  },
  "proposedCorrections": [
    "Filled serviceDate from rawText using vendor memory pattern",
    "Matched to PO PO-A-051 (vendor + date + item match)"
  ],
  "requiresHumanReview": true,
  "reasoning": "Applied learned pattern: Leistungsdatum → serviceDate. Found single matching PO within 30 days with matching line items",
  "confidenceScore": 0.78,
  "memoryUpdates": [
    "Learned serviceDate mapping from Leistungsdatum"
  ],
  "auditTrail": [
    {
      "step": "recall",
      "timestamp": "2025-12-28T14:12:09.017Z",
      "details": "Found 1 vendor memories"
    },
    {
      "step": "apply",
      "timestamp": "2025-12-28T14:12:09.018Z",
      "details": "Filled serviceDate from rawText using vendor memory pattern"
    },
    {
      "step": "decide",
      "timestamp": "2025-12-28T14:12:09.018Z",
      "details": "Escalated due to low confidence"
    },
    {
      "step": "learn",
      "timestamp": "2025-12-28T14:12:09.019Z",
      "details": "Learned serviceDate mapping from Leistungsdatum"
    }
  ]
}
```

## 🎓 Learning Over Time Example

### First Invoice (INV-A-001)
- **No memory**: System extracts serviceDate using pattern detection
- **Human correction**: Confirms serviceDate extraction
- **Learning**: Stores "Leistungsdatum" → serviceDate pattern for Supplier GmbH
- **Result**: Requires review (low confidence, no prior memory)

### Second Invoice (INV-A-002) - Same Vendor
- **Memory recalled**: Finds learned "Leistungsdatum" pattern
- **Auto-applied**: Fills serviceDate using learned pattern
- **Result**: Auto-approved (higher confidence, learned pattern applied)

## 📁 Project Structure

```
flowbit-memory-agent/
├── data/
│   ├── invoices_extracted.json      # Input invoices
│   ├── human_corrections.json       # Human feedback/corrections
│   ├── purchase_orders.json          # PO data for matching
│   └── reference_data.json          # Reference data
├── src/
│   ├── engine/
│   │   ├── recall.ts                # Memory recall logic
│   │   ├── apply.ts                 # Pattern application
│   │   ├── decide.ts                # Review decision logic
│   │   └── learn.ts                 # Learning from corrections
│   ├── memory/
│   │   ├── vendorMemory.ts          # Vendor-specific memory
│   │   ├── correctionMemory.ts      # Correction patterns
│   │   └── resolutionMemory.ts      # Decision history & duplicates
│   ├── utils/
│   │   ├── audit.ts                  # Audit logging
│   │   └── confidence.ts             # Confidence calculations
│   ├── db.ts                        # Database setup
│   └── index.ts                     # Main entry point
├── demo/
│   └── runDemo.ts                   # Demo script
├── memory.db                        # SQLite database (generated)
├── package.json
├── tsconfig.json
└── README.md
```

## 🔧 Configuration

### TypeScript Configuration
- `module: ES2020` - ES modules
- `resolveJsonModule: true` - JSON imports
- `strict: true` - Strict type checking

### Database Schema

```sql
CREATE TABLE vendor_memory (
  vendor TEXT,
  key TEXT,
  value TEXT,
  confidence REAL,
  lastUpdated TEXT
);

CREATE TABLE correction_memory (
  pattern TEXT,
  action TEXT,
  confidence REAL,
  lastUpdated TEXT
);

CREATE TABLE resolution_memory (
  invoiceId TEXT,
  decision TEXT,
  timestamp TEXT
);
```

## 🎯 Expected Outcomes

### Supplier GmbH
- ✅ After learning from INV-A-001, reliably fills serviceDate from "Leistungsdatum"
- ✅ INV-A-003 auto-suggests PO-A-051 (single matching PO + item match)

### Parts AG
- ✅ After learning from INV-B-001, detects "VAT included" and recalculates tax/gross
- ✅ Missing currency recovered from rawText with vendor-specific confidence

### Freight & Co
- ✅ Skonto terms detected and recorded as structured memory
- ✅ Descriptions like "Seefracht/Shipping" map to SKU FREIGHT

### Duplicate Detection
- ✅ INV-A-004 and INV-B-004 flagged as duplicates (same vendor + invoiceNumber + close dates)

## 🧪 Testing

The demo script (`demo/runDemo.ts`) processes all invoices sequentially, showing:
1. Initial processing with no memory
2. Learning from human corrections
3. Application of learned patterns to subsequent invoices
4. Improvement in confidence and auto-approval rates

## 📝 Scripts

- `npm start` - Run main index script
- `npm run demo` - Run learning demonstration
- `npm run clear-db` - Clear database for fresh start

## 🔍 Key Algorithms

### PO Matching Algorithm
1. Filter POs by vendor
2. Filter POs within 30 days of invoice date
3. Match by line item SKUs
4. Return match only if exactly one PO matches (high confidence)

### VAT Recalculation
```
If "VAT included" detected:
  netTotal = grossTotal / (1 + taxRate)
  taxTotal = grossTotal - netTotal
```

### Duplicate Detection
```
For each invoice:
  Check if same vendor + invoiceNumber exists
  If dates within 7 days → flag as duplicate
```

## 🎬 Demo Video Guide

To create the demo video:

1. **Clear the database**: `npm run clear-db`
2. **Run the demo**: `npm run demo`
3. **Show the output**: Highlight how:
   - First invoice requires review and learns patterns
   - Second invoice from same vendor uses learned memory
   - Confidence improves over time
   - Different vendors have different learned patterns

## 📄 License

This project is part of the Flowbit Memory Agent assignment.

## 👤 Author

Flowbit Memory Agent Implementation

---

**Note**: The system is designed to learn incrementally. Each human correction improves future processing for the same vendor, demonstrating true learning over time.

