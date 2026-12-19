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
