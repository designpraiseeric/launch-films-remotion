import tl from './timeline.json';
export const FPS = 30;
export const TOTAL = Math.ceil((tl as any).total * FPS);
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const lines: Record<string, any> = Object.fromEntries((tl as any).lines.map((l: any) => [l.id, l]));
// Frame of the n-th occurrence of `word` in line `id`, cut ~1 frame before the onset.
export const cue = (id: string, word: string | string[], n = 0, off = -1): number => {
  const L = lines[id]; if (!L) throw new Error('no line ' + id);
  const alts = (Array.isArray(word) ? word : [word]).map(norm);
  const hits = L.words.filter((w: any) => alts.includes(norm(w.w)) || alts.some(a => norm(w.w).startsWith(a) && a.length > 3));
  const h = hits[n]; if (!h) throw new Error(`cue miss ${id}:${word}#${n} in "${L.asr}"`);
  return Math.round(h.t * FPS) + off;
};
export const lineStart = (id: string) => Math.round(lines[id].start * FPS) - 1;
export const lineEnd = (id: string) => Math.round(lines[id].end * FPS);
export const allLines = () => (tl as any).lines;
