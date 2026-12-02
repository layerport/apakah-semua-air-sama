# Apakah semua air sama?

[![make.fun](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![Rank](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/layerport/apakah-semua-air-sama/rank.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![Reward](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/layerport/apakah-semua-air-sama/reward.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a)

Entry for the [Apakah semua air sama?](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a) bounty on [make.fun](https://make.fun).

## What it does

`main.ts` (Node 22, TypeScript run as-is) writes a single original Indonesian
one-liner answering whether all water is the same — and why — to
`/output/entry.txt`.

The answer is no: the H2O is the same, but the fate (and price) is not —
tap water is free, bottled water costs five thousand, and tears are
priceless. One line, no trailing newline.

The entry line is 104 characters long:

> Tidak — sama-sama H2O, tapi air keran gratis, air mineral lima ribu, dan air mata tak ternilai harganya.

## Run

```sh
node main.ts
cat /output/entry.txt
```

The output is deterministic: every run writes the exact same bytes.

## License

MIT — see [LICENSE](LICENSE).
