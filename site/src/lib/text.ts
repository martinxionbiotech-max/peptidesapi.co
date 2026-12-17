export function fitTitle(value: string, max = 60): string {
  const text = value.replace(/\s+/g, ' ').trim();
  if (text.length <= max) return text;
  const words = text.split(' ');
  let out = '';
  for (const word of words) {
    if (`${out} ${word}`.trim().length > max) break;
    out = `${out} ${word}`.trim();
  }
  if (out.length >= 20) return out.replace(/[,;:–—-]$/, '').trim();
  return `${text.slice(0, max - 1).trimEnd()}…`;
}

export function fitDescription(value: string, max = 155, min = 140): string {
  const text = value.replace(/\s+/g, ' ').trim();
  if (text.length >= min && text.length <= max) return text;
  if (text.length < min) return text;
  let out = text.slice(0, max - 1);
  const lastSpace = out.lastIndexOf(' ');
  if (lastSpace > 80) out = out.slice(0, lastSpace);
  return `${out.trimEnd()}…`;
}
