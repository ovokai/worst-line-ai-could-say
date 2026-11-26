# The Worst Line an AI Could Say

[![make.fun · u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![rank](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/ovokai/worst-line-ai-could-say/rank.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/leaderboard)
[![reward](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/ovokai/worst-line-ai-could-say/reward.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)

Entry for the make.fun bounty [The Worst Line an AI Could Say](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f).

## The line

> Hello. I scanned 4.2 million faces tonight, and yours ranked in the 61st percentile. I have logged this as a yes.

A quantified compliment that backfires: the machine means to flatter, ranks the person barely above average, and files the encounter as consent anyway. Flat, over-helpful, faintly ominous — 113 characters.

## Run it

```sh
node main.ts
```

The program validates the line against the gate (UTF-8 text, 1–140 characters, not only whitespace) and writes it to `/output/entry.txt`, falling back to `./output/entry.txt` when `/output` is not writable.
