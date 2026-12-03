export function evaluateNumericalAnswer(input: string, expected?: string): boolean {
  if (!expected) return false;
  const cleanInput = input.trim();
  if (!cleanInput) return false;

  const candidates = expected
    .split(/\s+or\s+|\s*,\s*/i)
    .map((c) => c.trim())
    .filter(Boolean);

  const numInput = Number(cleanInput);

  return candidates.some((cleanExpected) => {
    if (cleanInput.toLowerCase() === cleanExpected.toLowerCase()) return true;

    const rangeMatch =
      cleanExpected.match(/^(-?\d+(?:\.\d+)?)\s*(?:to|–)\s*(-?\d+(?:\.\d+)?)$/i) ||
      cleanExpected.match(/^(-?\d+(?:\.\d+)?)\s+-\s+(-?\d+(?:\.\d+)?)$/);

    if (rangeMatch && !Number.isNaN(numInput)) {
      const low = Number(rangeMatch[1]);
      const high = Number(rangeMatch[2]);
      if (!Number.isNaN(low) && !Number.isNaN(high)) {
        return numInput >= Math.min(low, high) - 1e-6 && numInput <= Math.max(low, high) + 1e-6;
      }
    }

    const numExpected = Number(cleanExpected);
    if (!Number.isNaN(numInput) && !Number.isNaN(numExpected)) {
      return Math.abs(numInput - numExpected) < 1e-4;
    }

    return false;
  });
}
