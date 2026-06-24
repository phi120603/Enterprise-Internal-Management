export function percentageToDecimal(percentage: number): number {
  return percentage / 100;
}

export function decimalToPercentage(decimal: number): number {
  return decimal * 100;
}

export function clampPercent(value: number): number {
  return Math.max(0, Math.min(100, value));
}

export function roundToDecimalPlaces(
  value: number,
  decimalPlaces: number,
): number {
  const factor = Math.pow(10, decimalPlaces);
  return Math.round(value * factor) / factor;
}
