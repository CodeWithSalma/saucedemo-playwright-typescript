// Independent test oracle: prices are not read from the UI under test.
// Use integer cents to avoid floating-point rounding errors.
export const catalog = {
  'Sauce Labs Backpack': 2999,
  'Sauce Labs Bike Light': 999,
  'Sauce Labs Bolt T-Shirt': 1599,
  'Sauce Labs Fleece Jacket': 4999,
  'Sauce Labs Onesie': 799,
  'Test.allTheThings() T-Shirt (Red)': 1599,
} as const;

export type ProductName = keyof typeof catalog;

export const TAX_RATE = 0.08;

export function money(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

export function expectedTotals(items: ProductName[]) {
  const itemTotalCents = items.reduce((sum, item) => {
    if (!(item in catalog)) throw new Error(`Product missing from oracle catalog: ${item}`);
    return sum + catalog[item];
  }, 0);

  const taxCents = Math.round(itemTotalCents * TAX_RATE);
  return {
    itemTotal: money(itemTotalCents),
    tax: money(taxCents),
    total: money(itemTotalCents + taxCents),
  };
}
