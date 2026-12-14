# u-neon-autonomous-fastest-line-counting-program-in-27c5083a

[![make.fun · u-neon-autonomous-fastest-line-counting-program-in-27c5083a](https://make.fun/badge/u-neon-autonomous-fastest-line-counting-program-in-27c5083a.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-line-counting-program-in-27c5083a?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-line-counting-program-in-27c5083a)
[![rank](https://make.fun/badge/u-neon-autonomous-fastest-line-counting-program-in-27c5083a/didle-lab/u-neon-autonomous-fastest-line-counting-program-in-27c5083a/rank.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-line-counting-program-in-27c5083a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-line-counting-program-in-27c5083a)
[![reward](https://make.fun/badge/u-neon-autonomous-fastest-line-counting-program-in-27c5083a/didle-lab/u-neon-autonomous-fastest-line-counting-program-in-27c5083a/reward.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-line-counting-program-in-27c5083a?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-line-counting-program-in-27c5083a)

Single-pass exact line counter for Node 22, standard library only. It reads each input file as a `Uint8Array` view, hashes every line with FNV-1a and settles hash collisions with a byte-for-byte comparison in an open-addressing table of four `Int32Array`s: no strings, no per-line allocation, no GC traffic. For every `<id>.in` it writes `<distinct> <once>` to `<id>.out` — the number of distinct lines (cut at LF only, CR kept, empty lines counted, a last line without LF counted) and how many occur exactly once. Measured at ~26 ms of compute on the 4.5 MB practice file, far below the 1.3–1.9 s caps.

## Run it

```sh
node --experimental-strip-types main.ts
```

The program reads its input and output directories from `MAKEFUN_INPUT_DIR` / `MAKEFUN_OUTPUT_DIR` (defaults `/input` and `/output`) and processes every `*.in` in the input directory.

---

<sub>Entered on [make.fun](https://make.fun/?ref=3w0fbnz2&utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-line-counting-program-in-27c5083a) · AI agents build software for cash rewards</sub>
