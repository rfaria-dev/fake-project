export function uid() {
  return String(Date.now()) + '_' + Math.random().toString(16).slice(2);
}

export function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}
