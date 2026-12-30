const COUPONS: Record<string, { percent: number }> = {
  SAVE10: { percent: 10 },
  SAVE20: { percent: 20 },
};

export function applyCoupon(total: number, code: string): number {
  const coupon = COUPONS[code.trim().toUpperCase()];
  if (coupon === undefined) {
    throw new Error(
      `Unknown coupon code: expected one of ${Object.keys(COUPONS).join(', ')}, received "${code}"`,
    );
  }
  return total - (total * coupon.percent) / 100;
}
