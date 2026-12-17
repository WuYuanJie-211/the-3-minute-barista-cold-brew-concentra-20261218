# The 3-Minute Barista Cold Brew Concentrate Formula

[![make.fun competition](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)
[![rank](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/WuYuanJie-211/the-3-minute-barista-cold-brew-concentra-20261218/rank.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)
[![reward](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/WuYuanJie-211/the-3-minute-barista-cold-brew-concentra-20261218/reward.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)

A three-minute hands-on cold brew concentrate: weigh, bloom, steep,
filter, then dilute to taste. The whole formula fits in 160 characters.

## Run

```sh
node main.ts
```

`main.ts` writes the entry text to `$ENTRY_OUT`, or to
`/output/entry.txt` when `ENTRY_OUT` is not set. The text is checked to
be 1–180 characters, written with mode 0644, and read back to confirm
it matches exactly. The program also verifies that every required
detail — both weights, the grind cue, the steep time, the dilution
ratio, and the bloom step — is present before writing.

## Why this formula works

- **1:5 by weight** (90g coffee to 450g water) brews a true concentrate,
  strong enough to survive ice and milk after dilution.
- **Coarse sea-salt grind** keeps fines out of the cup, so the long
  steep extracts sweetness without muddy over-extraction.
- **One-minute bloom** wets the grounds evenly before the rest of the
  water goes in; that even wetting is the anti-bitterness secret.
- **16-hour steep, then filter** gives a clean, chocolatey base.
- **Dilute 1:1** with water or milk to serve; the concentrate keeps
  well in the fridge for the week.

## License

MIT
