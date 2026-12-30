import { applyCoupon } from './coupon.js';
import { bulkDiscountPercent } from './bulk-discount.js';
import { getPriceLabel } from './price-label.js';

console.log('Label for P1:', await getPriceLabel('P1'));
console.log('Bulk discount for 10 items:', bulkDiscountPercent(10));
console.log('1000 with coupon save10:', applyCoupon(1000, 'save10'));
