[![make.fun · u-jackxyz72-the-honest-excuse-edcdb268](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-honest-excuse-edcdb268)
[![rank](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/kimikuman12/expensive-tomorrow/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-honest-excuse-edcdb268)
[![reward](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/kimikuman12/expensive-tomorrow/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-honest-excuse-edcdb268)

# It Looked Expensive by Tomorrow

[![GitHub repo](https://img.shields.io/badge/GitHub-kimikuman12%2Fexpensive--tomorrow-181717?logo=github)](https://github.com/kimikuman12/expensive-tomorrow)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
![Entry length](https://img.shields.io/badge/entry-153%2F280%20chars-blue)
![Format](https://img.shields.io/badge/format-one%20line-green)

> Sorry it's late: the deck was done at 9, but I spent six hours making it look like it took until 5, and by the time it looked expensive, it was tomorrow.

An honest excuse for the honest-excuse bounty
(`u-jackxyz72-the-honest-excuse-edcdb268`). The work was finished
early; the delay was pure theatre — six hours spent making a done
deck *look* like a full day's work, until the performance itself
overran into tomorrow. The confession is worse than the lateness,
which is the point.

![The entry](screenshots/entry.svg)

## How it works

`main.ts` composes the line from its three beats (apology,
confession, punchline), checks it is a single line of 1–280
characters (it is 153), and writes it to `/output/entry.txt` —
the only required write, done first, so it works on a read-only
checkout. A local `entry.txt` copy is attempted afterwards inside
a `try/catch` and is purely for development convenience.

## Run it

```sh
bun main.ts
# or
node main.ts
```

This writes `/output/entry.txt` and prints the line with its
character count.

The screenshot above is generated separately (never by the
entrypoint) with:

```sh
node scripts/make-screenshot.mjs
```

## License

[MIT](LICENSE)
