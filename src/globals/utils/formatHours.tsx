export function formatHours(value?: number | null): string {
  if (typeof value !== 'number' || isNaN(value)) {
    return '0h';
  }

  return `${Math.round(value)}h`;
}
