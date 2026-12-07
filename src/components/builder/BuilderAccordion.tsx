import { Camera, Shield, Radio, Grid3X3, ChevronDown, ChevronUp } from "lucide-react";
import { products, steps } from "@/data/catalog";
import type { Product } from "@/types/bundle";
import type { BundleController } from "@/hooks/useBundle";
import { selectedCount } from "@/utils/pricing";
import { Button } from "@/components/ui/button";
import { ProductCard } from "./ProductCard";
const icons = [Camera, Shield, Radio, Grid3X3];
export function BuilderAccordion({
  bundle,
  onLearnMore,
}: {
  bundle: BundleController;
  onLearnMore: (product: Product) => void;
}) {
  return (
    <div className="builder">
      {steps.map((title, index) => {
        const open = bundle.state.activeStep === index;
        const Icon = icons[index] ?? Camera;
        const count = selectedCount(bundle.state, index);
        return (
          <section key={title} className={`builder-step ${open ? "is-open" : ""}`}>
            <div className="step-eyebrow">STEP {index + 1} OF 4</div>
            <Button
              variant="step"
              className="step-header"
              aria-expanded={open}
              aria-controls={`step-${index}`}
              onClick={() => bundle.setStep(open ? null : index)}
            >
              <Icon className="step-icon" />
              <span className="step-title">{title}</span>
              <span className="selection-count">{count > 0 ? `${count} selected` : ""}</span>
              {open ? (
                <ChevronUp className="step-chevron" />
              ) : (
                <ChevronDown className="step-chevron" />
              )}
            </Button>
            {open && (
              <div id={`step-${index}`} className="step-content">
                <div className="product-grid">
                  {products
                    .filter((p) => p.step === index)
                    .map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        bundle={bundle}
                        onLearnMore={onLearnMore}
                      />
                    ))}
                </div>
                <div className="next-wrap">
                  <Button
                    variant="next"
                    onClick={() => {
                      if (index < 3) bundle.setStep(index + 1);
                      else {
                        bundle.setStep(null);
                        document.getElementById("review")?.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                  >
                    {index < 3 ? `Next: ${steps[index + 1]}` : "Review your system"}
                  </Button>
                </div>
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
