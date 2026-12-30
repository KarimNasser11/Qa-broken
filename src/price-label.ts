const PRODUCTS: Record<string, { name: string; price: number }> = {
  P1: { name: 'Wireless Mouse', price: 250 },
  P2: { name: 'USB-C Cable', price: 99.5 },
};

async function fetchPrice(productId: string): Promise<string> {
  return PRODUCTS[productId].price.toFixed(2);
}

export async function getPriceLabel(productId: string): Promise<string> {
  const price = await fetchPrice(productId);
  return `${PRODUCTS[productId].name}: ${price} EGP`;
}
