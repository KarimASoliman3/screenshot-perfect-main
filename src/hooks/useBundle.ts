import { useEffect, useState } from "react";
import { changeQuantity, initialBundle, restoreBundle, STORAGE_KEY } from "@/utils/bundle-state";
export function useBundle() {
  const [state, setState] = useState(initialBundle);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    try {
      setState(restoreBundle(localStorage.getItem(STORAGE_KEY)));
    } catch {
      setNotice("Saved systems are unavailable in this browser.");
    }
  }, []);
  return {
    state,
    notice,
    setNotice,
    updateQuantity: (id: string, variant: string, delta: number) =>
      setState((s) => changeQuantity(s, id, variant, delta)),
    selectVariant: (id: string, variant: string) =>
      setState((s) => ({ ...s, variants: { ...s.variants, [id]: variant } })),
    setStep: (step: number | null) => setState((s) => ({ ...s, activeStep: step })),
    save: () => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        setNotice("Your system is saved. It will be here when you come back.");
      } catch {
        setNotice("Your system could not be saved. Please allow browser storage and try again.");
      }
    },
  };
}
export type BundleController = ReturnType<typeof useBundle>;
