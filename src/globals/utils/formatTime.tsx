export function formatTime(value: number): string {
  return `${Math.round(value * 10) / 10}h`;
}
