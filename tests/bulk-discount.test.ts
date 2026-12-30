import { describe, expect, test } from 'vitest';
import { bulkDiscountPercent } from '../src/bulk-discount.js';

describe('bulkDiscountPercent', () => {
  test.each([
    [1, 0],
    [9, 0],
    [10, 5],
    [11, 5],
    [49, 5],
    [50, 10],
    [51, 10],
  ])('a quantity of %i gets %i percent', (quantity, expected) => {
    expect(bulkDiscountPercent(quantity)).toBe(expected);
  });

  test.each([0, -1])(
    'throws a RangeError for a quantity of %i',
    (quantity) => {
      expect(() => bulkDiscountPercent(quantity)).toThrow(RangeError);
    },
  );
});
