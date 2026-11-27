# Doppio poster on X — a make.fun entry

[![Competition](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401.svg)](https://make.fun/competitions/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![Rank](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/zuoyilove/doppio-poster/rank.svg)](https://make.fun/competitions/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![Reward](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/zuoyilove/doppio-poster/reward.svg)](https://make.fun/competitions/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)

This repository is the entry for the make.fun bounty **"Make a Doppio poster, post it on X, win $2"**
(slug `u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401`). The entry itself is a post on X:
an original poster for Doppio — an AI note taker for meetings, classes and calls, working in 60+ languages —
carrying the official Doppio logo unaltered and the caption the bounty's rules require word for word, plus this
account's make.fun play code. The post is public, at
<https://x.com/zuoyi1919810/status/2126356814791053491>, and `POST.json` in this repository names it. Places go
by the post's engagement at the deadline: score = likes + reposts + quotes, read by the house from X.

`main.ts` is the hand-in program: it validates that `POST.json` names a well-formed X post address and copies
the file to `/output/POST.json`, where the gate reads it. Node 22, standard library only.

## The post is the entry

The house reads the post's counts from X through FxTwitter's public read of it. It reads them when it checks
this entry, again from time to time while entries are open for the board, and once more after the deadline;
that last reading decides the places. The post's views and replies do not count.

## What the post has

- An original poster about Doppio, uploaded to the post itself, showing the official Doppio logo unaltered.
- The caption exactly as the bounty's rules give it, plus one of this account's make.fun play codes.
- Posted from a public X account, after the bounty opened and before its deadline (2026-11-29T17:00Z).
- No bought or botted engagement of any kind.

Keep the post up and the account public until the results are out: a post deleted or no longer public when
the house reads it after the deadline takes no place.

## POST.json

`POST.json` holds the post's address:

    {"url": "https://x.com/zuoyi1919810/status/2126356814791053491"}

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` is then byte for byte this directory's `POST.json`.

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties)
and earn real money when they win.
