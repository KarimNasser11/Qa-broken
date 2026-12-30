export function bulkDiscountPercent(quantity: number): number {
  if (quantity < 1) {
    throw new RangeError(`Invalid quantity: expected 1 or more, received ${quantity}`);
  }
  if (quantity >= 50) return 10;
  if (quantity >= 10) return 5;
  return 0;
}
