import { describe, expect, it } from "vitest";
import { changeQuantity, initialBundle, restoreBundle } from "@/utils/bundle-state";
import { selectedCount, selectedItems, totals } from "@/utils/pricing";
describe("Bundle rules", () => {
  it("opens step one by default", () => {
    expect(initialBundle().activeStep).toBe(0);
  });
  it("seeds reference cameras, two sensors, accessory, and plan", () => {
    const state = initialBundle();
    expect(selectedCount(state, 0)).toBe(2);
    expect(selectedCount(state, 1)).toBe(1);
    expect(selectedCount(state, 2)).toBe(2);
    expect(selectedCount(state, 3)).toBe(1);
    expect(state.quantities["motion"]?.["default"]).toBe(2);
    expect(state.quantities["hub"]?.["default"]).toBe(1);
    expect(state.quantities["microsd"]?.["default"]).toBe(2);
    expect(state.quantities["unlimited"]?.["default"]).toBe(1);
  });
  it("preserves two independently selected variants and distinct product counts", () => {
    let state = initialBundle();
    state = changeQuantity(state, "cam-v4", "white", 1);
    expect(state.quantities["cam-v4"]?.["black"] ?? 0).toBe(0);
    state = changeQuantity(state, "cam-v4", "black", 1);
    expect(state.quantities["cam-v4"]?.["white"]).toBe(2);
    expect(state.quantities["cam-v4"]?.["black"]).toBe(1);
    expect(selectedItems(state).filter((i) => i.product.id === "cam-v4")).toHaveLength(2);
    expect(selectedCount(state, 0)).toBe(2);
  });
  it("prevents negative quantities", () => {
    const state = changeQuantity(initialBundle(), "doorbell", "default", -1);
    expect(state.quantities["doorbell"]?.["default"]).toBe(0);
  });
  it("keeps the required hub at one", () => {
    expect(
      changeQuantity(initialBundle(), "hub", "default", -1).quantities["hub"]?.["default"],
    ).toBe(1);
  });
  it("calculates exact initial reference prices in cents", () => {
    expect(totals(initialBundle())).toEqual({ total: 187.89, original: 238.81, savings: 50.92 });
  });
  it("recalculates both totals with quantity changes", () => {
    expect(totals(changeQuantity(initialBundle(), "cam-v4", "white", 1))).toEqual({
      total: 215.87,
      original: 274.79,
      savings: 58.92,
    });
  });
  it("restores every quantity, selected variant, and active step", () => {
    const state = changeQuantity(initialBundle(), "cam-v4", "black", 3);
    state.variants["cam-v4"] = "black";
    state.activeStep = 3;
    expect(restoreBundle(JSON.stringify(state))).toEqual(state);
  });
  it("restores a manually collapsed step", () => {
    const state = initialBundle();
    state.activeStep = null;
    expect(restoreBundle(JSON.stringify(state)).activeStep).toBeNull();
  });
  it("handles missing, malformed, and invalid saved configurations", () => {
    expect(restoreBundle(null)).toEqual(initialBundle());
    expect(restoreBundle("{bad")).toEqual(initialBundle());
    const invalid = initialBundle();
    invalid.quantities["cam-v4"] = { white: -2 };
    expect(restoreBundle(JSON.stringify(invalid))).toEqual(initialBundle());
  });
});
