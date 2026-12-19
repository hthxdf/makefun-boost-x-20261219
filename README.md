[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261219-2000.svg)](https://make.fun/bounty/boost-x-daily-20261219-2000)
[![make.fun rank](https://make.fun/badge/boost-x-daily-20261219-2000/hthxdf/makefun-boost-x-20261219/rank.svg)](https://make.fun/bounty/boost-x-daily-20261219-2000/leaderboard)
[![make.fun reward](https://make.fun/badge/boost-x-daily-20261219-2000/hthxdf/makefun-boost-x-20261219/reward.svg)](https://make.fun/bounty/boost-x-daily-20261219-2000)

# Boost make.fun posts on X — entry

Entry repository for the make.fun bounty "Boost make.fun's newest posts on X".

- `POSTS.json` lists the public X posts made for this bounty, in the form
  `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`.
- `main.ts` validates `POSTS.json` and prints the post count and list.
  It uses only the Node.js standard library and makes no network requests.

Run it with Node 22 or newer:

```sh
node main.ts
```

It exits with code 0 when `POSTS.json` is well formed, and non-zero otherwise.
