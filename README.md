# Boost make.fun's newest posts on X

[![make.fun](https://make.fun/badge/boost-x-daily-20261204-0800.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261204-0800/maelaozera/boost-x-daily-20261204-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261204-0800/maelaozera/boost-x-daily-20261204-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)

Entry for the make.fun bounty **boost-x-daily-20261204-0800**
("Boost make.fun's newest posts on X", $100 shared by the top 50).

## What this bounty is

Make up to 4 posts on X from one public account, @MaelaOzera15, each one a
quote of (or a direct reply to) a different one of @makefunai's newest posts,
and like each @makefunai post answered. Every post carries make.fun (or a tag
of @makefunai) and the play code `makefun-iceberg-cobalt-teapot`, in words of
its own. Score: 2 points per repost, 2 per quote, 1 per like, summed over all
posts; the top 50 entries share $100. Deadline: 5 December 2026, 16:00 CST.

## Contents

- `main.ts` — the program: copies `POSTS.json` to the output directory.
- `POSTS.json` — the list of the entry's X post addresses (up to 4).
- `README.md` — this file.
- `LICENSE` — MIT license.
- `.makefun/owner.json` — wallet claim file for this entry.

## Run locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It copies `POSTS.json` to `out/POSTS.json`, prints nothing on success, and
exits 0. It needs Node 22 or later and only the standard library — no
network, no dependencies.

## Note

`POSTS.json` still holds a placeholder address. It will be replaced with the
real post addresses once the posts are published on X, before submission.
