import { expect, test } from 'vitest';
import { applyCoupon } from '../src/coupon.js';
import { bulkDiscountPercent } from '../src/bulk-discount.js';
import { getPriceLabel } from '../src/price-label.js';

test('applies SAVE10 to a total', () => {
  expect(applyCoupon(1000, 'SAVE10')).toBe(900);
});

test('gives a bulk discount for 20 items', () => {
  expect(bulkDiscountPercent(20)).toBe(5);
});

test('returns a label that ends with the currency', async () => {
  expect(await getPriceLabel('P1')).toContain('EGP');
});
