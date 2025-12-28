export function decide(confidence: number, corrections: string[], audit: any[]) {
    const requiresHumanReview = confidence < 0.8;
  
    audit.push({
      step: "decide",
      timestamp: new Date().toISOString(),
      details: requiresHumanReview
        ? "Escalated due to low confidence"
        : "Auto-approved"
    });
  
    return requiresHumanReview;
  }
  