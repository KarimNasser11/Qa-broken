# Fault log

Each fault was seeded alone on the fixed code. The expected test was written down before the run,
the full suite (20 tests) was run, and the file was reverted with `git restore`.

| # | Seeded fault | Test expected to fail (predicted before the run) | Test that actually failed | Result |
|---|---|---|---|---|
| 1 | Original bug 1: `src/coupon.ts` looks up `COUPONS[code]` with no check | accepts a coupon code written in lowercase | That test, plus the surrounding spaces, unknown code, code exactly as typed and empty code tests (5 failed). Lowercase: `TypeError: Cannot read properties of undefined (reading 'percent')` | Killed |
| 2 | Original bug 2: `src/bulk-discount.ts` `>= 10` changed to `> 10` | a quantity of 10 gets 5 percent | a quantity of 10 gets 5 percent (`expected +0 to be 5`) | Killed |
| 3 | Original bug 3: `src/price-label.ts` `await` removed | shows the product name, the price and the currency | That test, plus "shows a fractional price with two decimals" (2 failed). Received `[object Promise]` | Killed |
| 4 | Changed boundary: `src/bulk-discount.ts` `>= 50` changed to `> 50` | a quantity of 50 gets 10 percent | a quantity of 50 gets 10 percent (`expected 5 to be 10`) | Killed |
| 5 | Weakened validation: `src/bulk-discount.ts` `< 1` changed to `< 0` | throws a RangeError for a quantity of 0 | throws a RangeError for a quantity of 0 (no error was thrown) | Killed |
| 6 | Missing step: `src/coupon.ts` `.trim()` removed | accepts a coupon code with surrounding spaces | accepts a coupon code with surrounding spaces (`Unknown coupon code`) | Killed |
| 7 | Changed number: `src/coupon.ts` SAVE20 `percent: 20` changed to `25` | applies a 20 percent discount for SAVE20 | applies a 20 percent discount for SAVE20 (`expected 750 to be 800`) | Killed |

No fault survived, so no test had to be strengthened.

Mutation score: 7/7 (100%)

After the last fault, `git status` and `git diff` were empty and all 20 tests passed.
