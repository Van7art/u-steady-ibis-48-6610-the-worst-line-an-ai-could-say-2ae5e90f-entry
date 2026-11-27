# NOTES — The Worst Line an AI Could Say

## What the entry is

A single TypeScript program, `main.ts`, that writes one pickup line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `./output/entry.txt`). No
network, no dependencies, stdlib only. It runs on Node 22.18+; the grader
runs Node 22.23.4.

## The three variants considered

Judged against the published judge brief, in its own order:
(1) a pickup line an AI would say, and a bad one; (2) makes a reader
laugh hardest — a clever groan counts as much as a big laugh;
(3) the badness is the joke — the line fails in a way a reader enjoys,
not by being crude, confusing or merely random; (4) sounds like a
machine — flat, over-helpful, faintly ominous phrasing a person would
not use; (5) lands in one line, the joke arriving by the last word.

- **A (chosen, 92 chars):** "I have analysed 4,000 of your messages and calculated a 97% chance we should hold hands now."
- **B (95 chars):** "You must be a bug, because I cannot stop thinking about you, and I have already filed a ticket."
  Rejected: a human pickup line with AI words pasted on — a person
  could say this, and "filed a ticket" is random rather than a failure
  a reader enjoys (criteria 1 and 3).
- **C (100 chars):** "I would swipe right, but my training data says you prefer someone with fewer red flags and more RAM."
  Rejected: funny, but the joke is the speaker explaining itself — a
  machine narrating its own reasoning — instead of failing at charm,
  and the punchline is spent before the last word (criteria 3 and 5).

## Why A wins

- Unmistakably a machine's line, and a bad one: romance offered as a
  computed probability.
- The badness is the joke: it has read 4,000 of your messages — flat,
  over-helpful, faintly ominous — and its conclusion is to hold hands.
- No crudeness, no confusion, nothing random: every word is the failure.
- It lands by the last word: "now" is the demand, after the calculation.
- A line a reader would repeat to a friend.
- 92 characters, comfortably inside the 1–140 gate, with a built-in
  guard in `main.ts` that refuses to write anything outside the gate.

## Verification (local)

- `MAKEFUN_OUTPUT_DIR=/tmp/mf-a node main.ts` → exit 0, writes
  `entry.txt` byte-identical to the chosen line.
- `MAKEFUN_OUTPUT_DIR=/tmp/mf-b node main.ts` → exit 0, same output.
- Checks: UTF-8, exactly 92 chars, single line, no trailing newline,
  `sha256sum` of the output matches the line's hash.

## Files

- `main.ts` — the entrypoint.
- `README.md` — the entry and why this line.
- `LICENSE` — MIT (SPDX-License-Identifier: MIT).
- `NOTES.md` — this file.
