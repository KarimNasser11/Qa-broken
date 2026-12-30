const COUPONS: Record<string, { percent: number }> = {
  SAVE10: { percent: 10 },
  SAVE20: { percent: 20 },
};

export function applyCoupon(total: number, code: string): number {
  const coupon = COUPONS[code];
  return total - (total * coupon.percent) / 100;
}
