# Debug notes

Line numbers refer to the baseline commit on `main`, before the fixes.

## Defect 1: applyCoupon (rule R1)

- **Symptom:** checkout crashes for some coupon inputs, such as `save10`.
- **Expected:** `applyCoupon(1000, 'save10')` returns 900, because R1 ignores case and surrounding spaces. An unknown code throws a clear error.
- **Actual:** both kinds of input crash with the same unhelpful error.
- **Error:** `TypeError: Cannot read properties of undefined (reading 'percent')`
- **First frame in our code:** `src/coupon.ts:8:34`, in `applyCoupon`, called from `src/demo.ts:7`.
- **How I confirmed it:** I paused on `src/coupon.ts` line 8 with a debugger breakpoint and evaluated:
  - `code` was `save10`
  - `coupon` was `undefined`
  - `Object.keys(COUPONS)` was `SAVE10,SAVE20`
  - `COUPONS[code.trim().toUpperCase()].percent` was `10`, so normalizing the code finds the coupon
- **Root cause:** line 7 looks up the raw input. Keys are uppercase without spaces, so other spellings return `undefined`, and nothing checks for that before `.percent` is read.
- **Fix:** trim and uppercase the code for the lookup, and throw an `Error` naming the expected codes and the received code when no coupon matches.

## Defect 2: bulkDiscountPercent (rule R2)

- **Symptom:** customers who buy exactly 10 items get no bulk discount.
- **Expected:** `bulkDiscountPercent(10)` returns 5, because R2 starts the discount at 10 items.
- **Actual:** it returns 0.
- **Wrong output:** `Bulk discount for 10 items: 0`. There is no crash, so there is no stack trace.
- **How I confirmed it:** the boundary table passes for 9, 11, 49, 50 and 51 and fails only for 10 (`expected +0 to be 5`). Only the comparison with 10 can cause that.
- **Root cause:** `src/bulk-discount.ts` line 6 uses `quantity > 10`, which leaves out 10 itself.
- **Fix:** change `>` to `>=` on that line.

## Defect 3: getPriceLabel (rule R3)

- **Symptom:** the price label on the product page looks wrong.
- **Expected:** `Wireless Mouse: 250.00 EGP`
- **Actual:** `Wireless Mouse: [object Promise] EGP`
- **Wrong output:** the text above. There is no crash, so there is no stack trace.
- **How I confirmed it:** I paused on `src/price-label.ts` line 12 with a debugger breakpoint. `typeof price` was `object` and `price instanceof Promise` was `true`, where a string was expected.
- **Root cause:** line 11 calls the async function `fetchPrice` without `await`, so the template string converts the Promise itself to text.
- **Fix:** add `await` before `fetchPrice(productId)`.

## Debugger use

**Defect 1, VS Code debugger:** breakpoint on `src/coupon.ts` line 8, then `npm run demo` in a JavaScript Debug Terminal, on `main`. Execution paused on the breakpoint before the crash.

- **Variables** panel, **Local: applyCoupon**: `code` was `'save10'`, `coupon` was `undefined` and `total` was `1000`.
- **Call Stack** panel: `applyCoupon` at `src/coupon.ts` 8:34, called from `src/demo.ts` 7:41.

This shows the lookup on line 7 had already failed before line 8 read `.percent`.

The `COUPONS` expressions in Defect 1 and the values in Defect 3 were read separately, with breakpoints through the Node.js inspector on copies of the two baseline files.

## Why the starter tests were green

They only used an exact uppercase code, a quantity of 20, and a check that the label contains `EGP`. None of those inputs reaches a defect.
