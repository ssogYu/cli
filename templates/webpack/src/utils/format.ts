export function formatPercent(value: number | string): string {
  return typeof value === 'number' ? `${value.toFixed(2)}%` : value;
}
