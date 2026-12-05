# One Emoji for the Market Today — 🫠

[![Bounty](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/c/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7) [![Repo](https://img.shields.io/badge/repo-one--emoji--market--repo-green)](https://github.com/tuanluongtmdt/one-emoji-market-repo) [![Entry](https://img.shields.io/badge/entry-submitted-brightgreen)](https://make.fun/c/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)

## The entry

> 🫠

(1 character, one line — exactly one emoji, as the brief demands.)

## How it works

`main.ts` (Node v24 native TypeScript, stdlib only) writes the single emoji
above to `/output/entry.txt`. It guards loudly before writing: the entry must
be non-empty, a single line, at most 280 characters counted in code points,
and exactly 1 code point — one emoji, nothing else. After writing, it reads
the file back and fails unless the contents match the emoji byte for byte.

```sh
node main.ts
```

## Note

Why 🫠 fits today's market: BTC crashed toward $42k this week after the
post-quantum warning sell-off, and prices across the board sagged like a face
losing its shape. The melting face is the whole market mood in a single
glyph — no ticker, no caption, no commentary needed.
