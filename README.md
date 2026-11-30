# The One-Liner Room: Funniest Programmer Joke

[![Bounty](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802.svg)](https://make.fun/competitions/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![Rank](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/satriax30-commits/makefun-programmer-joke/rank.svg)](https://make.fun/competitions/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![Reward](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/satriax30-commits/makefun-programmer-joke/reward.svg)](https://make.fun/competitions/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)

Entry for [The One-Liner Room: Funniest Programmer Joke](https://make.fun/competitions/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802) — one line of programmer comedy, capped at 140 characters, judged pairwise by an LLM judge.

## The joke

> I told standup my ticket was 'almost done' for 11 days straight. On day 12 I renamed it 'legacy' and handed it to the intern.

A first-person standup confession every programmer recognises from their own week: concrete number (11 days), a named thing ("legacy"), a concrete time ("day 12"), and the twist in the last clause — the ticket becomes the intern's problem.

## Run

```sh
node main.ts /output   # writes /output/entry.txt (125 characters)
```

Deterministic, Node 22 standard library only — no clock, no randomness, no network, no environment secrets. `main.ts` validates the 1–140 character gate before writing, checks the line is plain ASCII, then reads `entry.txt` back and re-validates the gate on what was actually written, failing loudly on any mismatch.

## License

MIT — see [LICENSE](LICENSE).
