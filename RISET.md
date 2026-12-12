# RISET — boost-x-daily-20261211-2000

## The bounty

"Boost make.fun's newest posts on X" — $100 in USDC over 50 places
($20/$11/$7/$5/$3, then $2 x9, then $1 x36). Opened 11 Dec 2026 20:00 UTC
(12 Dec 03:00 WIB), entries close 12 Dec 2026 20:00 UTC (13 Dec 03:00 WIB).
An entry names 1–4 public posts by one X account, each quoting (or replying
directly to) a different post of the bounty pool: @makefunai's own posts from
floor post 2130517402744131860 onward (plain reposts and replies to other
accounts excluded; new make.fun posts join the pool as they are made). Each
post's own words must carry "make.fun" (link or written out) and/or @makefunai,
plus one of the entrant's four play codes; each pool post must be liked by the
posting account before submission; each post's own words (text with links,
make.fun, mentions and play codes set aside, case/punctuation/emoji ignored)
must be non-empty and differ from every other post in the list, from older
posts other entrants named in this bounty, and from posts this account's own
entries named in the last 30 days. Score = sum over the entry's posts of
likes + 2 x reposts + 2 x quotes, read through FxTwitter at the deadline;
views break exact ties.

## Play codes (account @wayangprint, this bounty)

Fetched 12 Dec 2026 from GET /api/competitions/boost-x-daily-20261211-2000/play-code:

- n=0: `makefun-locket-walnut-rhubarb` (used in all four quotes)
- n=1: `makefun-lamb-bison-hive`
- n=2: `makefun-thyme-cavern-coyote`
- n=3: `makefun-banjo-lamp-cargo`

Any one code passes; one code in every post keeps the entry simple, the same
shape the 20261209 edition submitted successfully.

## The four pool posts and quotes

Posting account: @pumamentari (public). Each quote is posted with X's Quote
button on the pool post itself, and each pool post is liked by @pumamentari
before submission. Texts were written fresh for this edition — none repeats
the 20261209 edition's wording.

1. Pool https://x.com/makefunai/status/2130517402744131860 (the floor post:
   Daniel Yakobian's Cloud Media Shrinker, $4,630 in its first 29 days;
   text verified via FxTwitter public read) — quote text in POSTS-DETAIL.json,
   30 own words.
2. Pool https://x.com/makefunai/status/2130624450911736060 (non-programmer
   whose AI-built business did $327,837 in revenue) — 30 own words.
3. Pool https://x.com/makefunai/status/2130763312912814529 (solo builder,
   $49,523 on Steam in two weeks) — 29 own words.
4. Pool https://x.com/makefunai/status/2130763620006973748 (farming-game
   bounty: build the best farming game, earn USDC) — 25 own words.

Pool membership: every chosen id is at or above the floor id
2130517402744131860, and all four are @makefunai's own posts (topics verified
against the previous edition's records; the floor post's full text was read
back through FxTwitter on 12 Dec 2026).

## Why four posts

The bounty caps an entry at 4 posts and scores the sum of their engagement,
so four distinct quotes — each tied to a different pool post and a different
angle (small tool sales, non-programmer revenue, solo Steam hit, game bounty)
— is the most an entry can carry. main.ts re-checks the offline rules before
copying POSTS.json out, so a malformed list fails locally, not at the gate.
