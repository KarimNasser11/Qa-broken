import { describe, expect, test } from 'vitest';
import { applyCoupon } from '../src/coupon.js';

describe('applyCoupon', () => {
  test('applies a 20 percent discount for SAVE20', () => {
    expect(applyCoupon(1000, 'SAVE20')).toBe(800);
  });

  test('accepts a coupon code written in lowercase', () => {
    expect(applyCoupon(1000, 'save10')).toBe(900);
  });

  test('accepts a coupon code with surrounding spaces', () => {
    expect(applyCoupon(1000, '  SAVE10  ')).toBe(900);
  });

  test('rejects an unknown code and says what happened, what was expected and what was received', () => {
    expect(() => applyCoupon(1000, 'SAVE99')).toThrow(
      new Error('Unknown coupon code: expected one of SAVE10, SAVE20, received "SAVE99"'),
    );
  });

  test('reports an unknown code exactly as the customer typed it', () => {
    expect(() => applyCoupon(1000, ' bogus ')).toThrow('received " bogus "');
  });

  test('rejects an empty coupon code', () => {
    expect(() => applyCoupon(1000, '')).toThrow('Unknown coupon code');
  });
});
