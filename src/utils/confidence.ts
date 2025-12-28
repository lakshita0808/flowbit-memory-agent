export function adjustConfidence(base: number, delta: number) {
    return Math.min(1, Math.max(0, base + delta))
  }
  