import { Shield } from "lucide-react";
import { images } from "@/data/catalog";
import type { Product } from "@/types/bundle";
import type { BundleController } from "@/hooks/useBundle";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { Button } from "@/components/ui/button";
import { money } from "@/utils/pricing";
export function ProductCard({
  product,
  bundle,
  onLearnMore,
}: {
  product: Product;
  bundle: BundleController;
  onLearnMore: (product: Product) => void;
}) {
  const variant = bundle.state.variants[product.id] ?? "default";
  const quantity = bundle.state.quantities[product.id]?.[variant] ?? 0;
  const selected = Object.values(bundle.state.quantities[product.id] ?? {}).some((q) => q > 0);
  return (
    <article className={`product-card ${selected ? "is-selected" : ""}`} aria-label={product.name}>
      {product.discount && <span className="discount-badge">Save {product.discount}%</span>}
      <div className="product-photo">
        {product.image === "plan" ? (
          <Shield className="plan-symbol" />
        ) : (
          <img src={images[product.image]} alt={product.name} />
        )}
      </div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p>
          {product.description}{" "}
          <Button variant="text" className="learn-link" onClick={() => onLearnMore(product)}>
            Learn More
          </Button>
        </p>
        {product.variants.length > 0 && (
          <div className="variant-selector" role="group" aria-label={`${product.name} color`}>
            {product.variants.map((v) => (
              <Button
                key={v.id}
                variant="swatch"
                className={variant === v.id ? "is-active" : ""}
                aria-pressed={variant === v.id}
                onClick={() => bundle.selectVariant(product.id, v.id)}
              >
                <span className={`color-swatch swatch-${v.color}`} />
                {v.name}
              </Button>
            ))}
          </div>
        )}
        <div className="product-controls">
          <QuantityStepper
            quantity={quantity}
            label={`${product.name}${product.variants.length ? ` ${product.variants.find((v) => v.id === variant)?.name ?? ""}` : ""}`}
            locked={product.required ?? false}
            onChange={(delta) => bundle.updateQuantity(product.id, variant, delta)}
          />
          <div className="product-price">
            {product.compareAt > product.price && <del>{money(product.compareAt)}</del>}
            <span>
              {product.price ? money(product.price) : "FREE"}
              {product.category === "Plan" ? "/mo" : ""}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
