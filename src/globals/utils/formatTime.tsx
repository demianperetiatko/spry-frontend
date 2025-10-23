export function formatTime(value?: number | null): string {
  if (typeof value !== 'number' || isNaN(value)) {
    return '0h';
  }
  return `${Number(value.toFixed(1))}h`;
}
