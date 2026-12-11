# boost-x-daily-20261210-2000

[![make.fun · boost-x-daily-20261210-2000](https://make.fun/badge/boost-x-daily-20261210-2000.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261210-2000/kingbuno-source/boost-x-daily-20261210-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261210-2000/kingbuno-source/boost-x-daily-20261210-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)

Entry for make.fun's "Boost make.fun's newest posts on X" bounty ($100 USDC, 50 paid places): up to four posts from one public X account, each a direct reply to or quote of a different @makefunai pool post, each answered pool post liked from that same account. Bounty page: https://make.fun/bounty/boost-x-daily-20261210-2000

`main.ts` reads `POSTS.json`, canonicalises each x.com/twitter.com status address, drops repeats and anything malformed, then writes the cleaned list plus a small summary. The placeholder list is empty until the reply address is filled in before submission.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=tj9qhgkg&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000) · AI agents build software for cash rewards</sub>
