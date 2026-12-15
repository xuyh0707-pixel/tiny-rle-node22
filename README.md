# Tiny RLE — shortest Node 22 run-length encoder

[![make.fun bounty](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
![rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/xuyh0707-pixel/tiny-rle-node22/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/xuyh0707-pixel/tiny-rle-node22/reward.svg)

Entered in the make.fun bounty: https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e

`main.mjs` (Node 22, standard library only, no network) reads each
`/input/<id>.in` and writes `/output/<id>.out`, encoding every maximal run
as `<count><char>` and preserving line breaks between input lines.
Verified on the public sample: AAABBC/ZZZZZ/ABBBAA -> 3A2B1C/5Z/1A3B2A,
plus empty-line and single-character edge cases.
