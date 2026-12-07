import { products } from "@/data/catalog";
import type { BundleState } from "@/types/bundle";
export const STORAGE_KEY = "wyze-security-system-v1";
export function initialBundle(): BundleState {
  return {
    quantities: Object.fromEntries(products.map((p) => [p.id, { ...p.defaultQuantities }])),
    variants: Object.fromEntries(products.map((p) => [p.id, p.variants[0]?.id ?? "default"])),
    activeStep: 0,
  };
}
export function changeQuantity(
  state: BundleState,
  id: string,
  variant: string,
  delta: number,
): BundleState {
  const product = products.find((p) => p.id === id);
  if (
    !product ||
    (product.variants.length
      ? !product.variants.some((v) => v.id === variant)
      : variant !== "default")
  )
    return state;
  const quantity = Math.max(
    product.required ? 1 : 0,
    (state.quantities[id]?.[variant] ?? 0) + delta,
  );
  return {
    ...state,
    quantities: { ...state.quantities, [id]: { ...state.quantities[id], [variant]: quantity } },
  };
}
export function restoreBundle(value: string | null): BundleState {
  const fallback = initialBundle();
  if (!value) return fallback;
  try {
    const parsed: unknown = JSON.parse(value);
    if (!parsed || typeof parsed !== "object") return fallback;
    const saved = parsed as Record<string, unknown>;
    if (
      !saved["quantities"] ||
      typeof saved["quantities"] !== "object" ||
      !saved["variants"] ||
      typeof saved["variants"] !== "object"
    )
      return fallback;
    const quantities = saved["quantities"] as Record<string, unknown>;
    const variants = saved["variants"] as Record<string, unknown>;
    for (const product of products) {
      const record = quantities[product.id];
      if (!record || typeof record !== "object") return fallback;
      const allowed = product.variants.length ? product.variants.map((v) => v.id) : ["default"];
      const clean: Record<string, number> = {};
      for (const [key, quantity] of Object.entries(record)) {
        if (
          !allowed.includes(key) ||
          typeof quantity !== "number" ||
          !Number.isSafeInteger(quantity) ||
          quantity < 0
        )
          return fallback;
        clean[key] = quantity;
      }
      if (product.required) clean["default"] = Math.max(1, clean["default"] ?? 1);
      fallback.quantities[product.id] = clean;
      const variant = variants[product.id];
      if (typeof variant === "string" && allowed.includes(variant))
        fallback.variants[product.id] = variant;
    }
    const step = saved["activeStep"];
    if (
      step === null ||
      (typeof step === "number" && Number.isInteger(step) && step >= 0 && step < 4)
    )
      fallback.activeStep = step;
    return fallback;
  } catch {
    return fallback;
  }
}
