export function calculateScrollProgress(
  scrollY: number,
  scrollHeight: number,
  innerHeight: number
): number {
  const scrollable = scrollHeight - innerHeight;
  if (!Number.isFinite(scrollable) || scrollable <= 0) {
    return 0;
  }
  const raw = scrollY / scrollable;
  return Math.min(1, Math.max(0, raw));
}

export function calculateCappedParallax(
  scrollY: number,
  speed: number,
  maxOffset: number
): number {
  if (!Number.isFinite(scrollY) || !Number.isFinite(speed) || !Number.isFinite(maxOffset)) {
    return 0;
  }
  const cap = Math.abs(maxOffset);
  const raw = scrollY * speed;
  return Math.min(cap, Math.max(-cap, raw));
}

export function getStaggerDelay(
  index: number,
  stepMs: number,
  maxDelayMs: number
): number {
  if (!Number.isFinite(index) || index <= 0 || stepMs <= 0 || maxDelayMs <= 0) {
    return 0;
  }
  return Math.min(maxDelayMs, Math.round(index * stepMs));
}
