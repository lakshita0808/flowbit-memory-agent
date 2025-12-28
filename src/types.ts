export interface Invoice {
    invoiceId: string;
    vendor: string;
    fields: any;
    rawText: string;
    confidence: number;
  }
  
  export interface Output {
    normalizedInvoice: any;
    proposedCorrections: string[];
    requiresHumanReview: boolean;
    reasoning: string;
    confidenceScore: number;
    memoryUpdates: string[];
    auditTrail: Audit[];
  }
  
  export interface Audit {
    step: "recall" | "apply" | "decide" | "learn";
    timestamp: string;
    details: string;
  }
  