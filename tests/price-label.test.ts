import { describe, expect, test } from 'vitest';
import { getPriceLabel } from '../src/price-label.js';

describe('getPriceLabel', () => {
  test('shows the product name, the price and the currency', async () => {
    const label = await getPriceLabel('P1');

    expect(label).toBe('Wireless Mouse: 250.00 EGP');
  });

  test('shows a fractional price with two decimals', async () => {
    const label = await getPriceLabel('P2');

    expect(label).toBe('USB-C Cable: 99.50 EGP');
  });
});
