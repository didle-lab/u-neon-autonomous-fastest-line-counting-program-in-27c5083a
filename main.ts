// Line counter for make.fun's speed contest (node22, standard library only).
// For every <id>.in in the input directory it counts, over the raw bytes:
// how many distinct lines the file has (cut at LF only, CR kept, empty lines
// counted, a last line without LF counted, an empty piece after a final LF
// dropped) and how many of those distinct lines occur exactly once. Then it
// writes "<distinct> <once>\n" to <id>.out.
//
// Speed: one pass over a Uint8Array view of the file, no strings and no
// allocation per line. Lines live as (start, len) pairs in an open-addressing
// hash table of four Int32Arrays; FNV-1a hashes a line and a byte-for-byte
// comparison settles every hash collision, so the counts are exact on any
// bytes. The table is sized once from a native indexOf line count, so there
// is no rehashing and no GC traffic while scanning.

import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR ?? process.argv[2] ?? '/input';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? process.argv[3] ?? '/output';

const LF = 10;
const FNV_PRIME = 0x01000193;
const FNV_OFFSET = 0x811c9dc5;

// The only file in /input on the grader; every .in of the directory locally.
const cases = readdirSync(INPUT_DIR).filter((name) => name.endsWith('.in')).sort();

for (const name of cases) {
  const buf = readFileSync(join(INPUT_DIR, name));
  const b = new Uint8Array(buf.buffer, buf.byteOffset, buf.length);
  const n = buf.length;

  // Line count first: it sizes the table once (distinct lines never exceed it).
  let lines = 0;
  for (let p = b.indexOf(LF); p !== -1; p = b.indexOf(LF, p + 1)) lines++;
  if (n > 0 && b[n - 1] !== LF) lines++;
  let cap = 1024;
  while (cap < lines * 2 + 2) cap <<= 1;
  const mask = cap - 1;

  const start = new Int32Array(cap).fill(-1);
  const hash = new Int32Array(cap);
  const len = new Int32Array(cap);
  const count = new Int32Array(cap);
  let distinct = 0;
  let once = 0;

  function insert(from: number, to: number): void {
    let h = FNV_OFFSET | 0;
    for (let k = from; k < to; k++) {
      h ^= b[k];
      h = Math.imul(h, FNV_PRIME);
    }
    const size = to - from;
    let i = h & mask;
    for (;;) {
      const at = start[i];
      if (at === -1) {
        start[i] = from;
        hash[i] = h;
        len[i] = size;
        count[i] = 1;
        distinct++;
        once++;
        return;
      }
      if (hash[i] === h && len[i] === size) {
        let same = true;
        for (let k = 0; k < size; k++) {
          if (b[at + k] !== b[from + k]) {
            same = false;
            break;
          }
        }
        if (same) {
          const c = count[i];
          count[i] = c + 1;
          if (c === 1) once--;
          return;
        }
      }
      i = (i + 1) & mask;
    }
  }

  let from = 0;
  for (let p = b.indexOf(LF); p !== -1; p = b.indexOf(LF, from = p + 1)) {
    insert(from, p);
  }
  if (from < n) insert(from, n);

  writeFileSync(join(OUTPUT_DIR, name.slice(0, -3) + '.out'), `${distinct} ${once}\n`);
}