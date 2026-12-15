export const MAX = 8;
export const toUSD = (v, cur, fx) => cur === 'USD' ? v : +(v * fx[cur].toUSD).toFixed(1);
export function parseSelection(search, bySlug) {
  const raw = new URLSearchParams(search).get('c') ?? '';
  return [...new Set(raw.split(',').filter(s => bySlug[s]))].slice(0, MAX);
}
