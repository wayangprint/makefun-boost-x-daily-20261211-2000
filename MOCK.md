# MOCK — boost-x-daily-20261211-2000

Offline mock of the house gate, run by main.ts against POSTS-DETAIL.json:

- 4 posts named (cap is 4, floor is 1): pass.
- Pool ids 2130517402744131860, 2130624450911736060, 2130763312912814529,
  2130763620006973748: all distinct, all >= floor 2130517402744131860: pass.
- Every text contains "make.fun" and `makefun-locket-walnut-rhubarb`: pass.
- Own-words recount (links, make.fun, mentions, play code set aside):
  30 / 30 / 29 / 25, matching the recorded counts, no two sets equal: pass.
- Program run: `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`
  exits 0 and copies POSTS.json byte for byte; a second run writes the same
  bytes: pass.

What the mock cannot check (house reads these from X at submission):
posts actually posted in the window from @pumamentari, quote ties to the pool
posts, likes on the four pool posts, and engagement counts. POSTS.json ships
with placeholder addresses until the quotes are live; the real addresses
replace them before submit, and POSTS-DETAIL.json `post` fields are filled in
at the same time.
