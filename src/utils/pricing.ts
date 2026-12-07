import { products } from "@/data/catalog";
import type { BundleItem, BundleState } from "@/types/bundle";
export const money = (value: number) => `$${value.toFixed(2)}`;
export function selectedItems(state: BundleState): BundleItem[] {
  return products.flatMap((product) =>
    Object.entries(state.quantities[product.id] ?? {})
      .filter(([, quantity]) => quantity > 0)
      .map(([variantId, quantity]) => ({
        product,
        variantId,
        variantName: product.variants.find((v) => v.id === variantId)?.name ?? "",
        quantity,
      })),
  );
}
export function totals(state: BundleState) {
  const items = selectedItems(state);
  const totalCents = items.reduce(
    (sum, item) => sum + Math.round(item.product.price * 100) * item.quantity,
    0,
  );
  const originalCents = items.reduce(
    (sum, item) => sum + Math.round(item.product.compareAt * 100) * item.quantity,
    0,
  );
  return {
    total: totalCents / 100,
    original: originalCents / 100,
    savings: (originalCents - totalCents) / 100,
  };
}
export function selectedCount(state: BundleState, step: number) {
  return products.filter(
    (p) => p.step === step && Object.values(state.quantities[p.id] ?? {}).some((q) => q > 0),
  ).length;
}
