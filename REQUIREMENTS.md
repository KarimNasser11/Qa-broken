# Requirements

> RECONSTRUCTED from the Assignment 6 brief. This is not the official starter file.
> The coupon codes, percentages, prices and label format are assumptions.

## R1 applyCoupon(total, code)

- Valid codes: `SAVE10` (10% off) and `SAVE20` (20% off).
- Letter case and surrounding spaces in the code are ignored.
- An unknown code throws an `Error` that states what happened, what was expected
  and what was received, including the received code.

## R2 bulkDiscountPercent(quantity)

- 1 to 9 items: 0
- 10 to 49 items: 5
- 50 items or more: 10
- A quantity below 1 throws a `RangeError`.

## R3 getPriceLabel(productId)

- Resolves to the product name and its price with two decimals and the currency,
  for example `Wireless Mouse: 250.00 EGP`.
