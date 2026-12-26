function channel(value: number): number {
  const c = value / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

export function contrastRatio(foreground: string, background: string): number {
  const lum = (hex: string) => {
    const h = hex.replace("#", "");
    const r = channel(parseInt(h.slice(0, 2), 16));
    const g = channel(parseInt(h.slice(2, 4), 16));
    const b = channel(parseInt(h.slice(4, 6), 16));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const a = lum(foreground);
  const b = lum(background);
  const lighter = Math.max(a, b);
  const darker = Math.min(a, b);
  return (lighter + 0.05) / (darker + 0.05);
}

export function formatRatio(value: number): string {
  return `${value.toFixed(2)}:1`;
}
