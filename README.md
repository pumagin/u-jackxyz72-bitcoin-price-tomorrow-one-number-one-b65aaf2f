# Bitcoin Price Tomorrow: One Number, One Reason

[![make.fun](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f.svg)](https://make.fun/competitions/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![rank](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/pumagin/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/rank.svg)](https://make.fun/competitions/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![reward](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/pumagin/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/reward.svg)](https://make.fun/competitions/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)

One exact Bitcoin price call for the Binance BTC/USDT daily close at 00:00 UTC on 7 December 2026 (the day after the entry deadline), plus one sentence of reasoning.

## The call

> Bitcoin closes at **$42,480** on 7 December 2026 (00:00 UTC). After a -14.9% day on $118B volume, sellers keep control into the weekend, $43,000 gives way, and the fall slows near $42,500 as the two-day flush loses momentum.

## Basis

Built 2026-12-05 ~17:15 UTC from the live price: CoinGecko reported BTC at **$43,089**, down **-14.9% in 24h** on **$117.7B** of 24h volume, after a two-day slide from ~$52,900. The program runs in a no-network grading sandbox, so the call is fixed at build time from that live price — it fetches nothing at grade time.

## Run

```sh
node main.ts
```

Writes `out/entry.txt` (220 characters, one price, one sentence of reasoning). `MAKEFUN_OUTPUT_DIR` overrides the output directory: unset writes to `out/`, an absolute path is used as-is, a relative path is resolved from the repo root. The program never deletes the output directory.

## License

MIT — see [LICENSE](LICENSE).

---

Referral code: `z9221bm1`
