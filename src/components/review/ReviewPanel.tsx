import { Shield, Truck } from "lucide-react";
import { images } from "@/data/catalog";
import guarantee from "@/assets/guarantee.png";
import type { Category } from "@/types/bundle";
import type { BundleController } from "@/hooks/useBundle";
import { money, selectedItems, totals } from "@/utils/pricing";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { Button } from "@/components/ui/button";
const categories: Category[] = ["Cameras", "Sensors", "Accessories", "Plan"];
export function ReviewPanel({
  bundle,
  onCheckout,
}: {
  bundle: BundleController;
  onCheckout: () => void;
}) {
  const items = selectedItems(bundle.state);
  const prices = totals(bundle.state);
  return (
    <aside id="review" className="review-panel" aria-label="Your security system">
      <div className="review-eyebrow">REVIEW</div>
      <div className="review-columns">
        <div className="review-items">
          <h1>Your security system</h1>
          <p className="review-description">
            Review your personalized protection system designed to keep what matters most safe.
          </p>
          {categories.map((category) => (
            <section className="review-category" key={category}>
              <h2>
                {category === "Plan" ? (
                  <>
                    <span className="desktop-plan-label">PLAN</span>
                    <span className="mobile-plan-label">HOME MONITORING PLAN</span>
                  </>
                ) : (
                  category.toUpperCase()
                )}
              </h2>
              {items
                .filter((item) => item.product.category === category)
                .map((item) => (
                  <div
                    className="review-item"
                    key={`${item.product.id}-${item.variantId}`}
                    aria-label={`${item.product.name} ${item.variantName} review item`}
                  >
                    {category === "Plan" ? (
                      <Shield className="review-plan-icon" />
                    ) : (
                      <img className="review-thumbnail" src={images[item.product.image]} alt="" />
                    )}
                    <div className={`review-item-name ${category === "Plan" ? "plan-name" : ""}`}>
                      {category === "Plan" ? (
                        <>
                          Cam <strong>Unlimited</strong>
                        </>
                      ) : (
                        item.product.name
                      )}
                      {item.product.variants.length > 0 &&
                        (item.variantId !== "white" ||
                          items.filter((selected) => selected.product.id === item.product.id)
                            .length > 1) && <small>{item.variantName}</small>}
                    </div>
                    {category !== "Plan" && (
                      <QuantityStepper
                        quantity={item.quantity}
                        locked={item.product.required ?? false}
                        label={`${item.product.name}${item.variantName ? ` ${item.variantName}` : ""} in review`}
                        onChange={(delta) =>
                          bundle.updateQuantity(item.product.id, item.variantId, delta)
                        }
                      />
                    )}
                    <div className="review-price">
                      {item.product.compareAt > item.product.price && (
                        <del>
                          {money(item.product.compareAt * item.quantity)}
                          {category === "Plan" ? "/mo" : ""}
                        </del>
                      )}
                      <strong>
                        {item.product.price ? money(item.product.price * item.quantity) : "FREE"}
                        {category === "Plan" ? "/mo" : ""}
                      </strong>
                    </div>
                  </div>
                ))}
              {!items.some((item) => item.product.category === category) && (
                <p className="empty-category">No {category.toLowerCase()} selected</p>
              )}
            </section>
          ))}
          <div className="shipping-row">
            <div className="shipping-icon">
              <Truck />
            </div>
            <span>Fast Shipping</span>
            <div className="review-price">
              <del>$5.99</del>
              <strong>FREE</strong>
            </div>
          </div>
        </div>
        <div className="review-bottom">
          <div className="guarantee-price">
            <img
              className="guarantee-badge"
              src={guarantee}
              alt="100% Wyze satisfaction guarantee"
            />
            <div className="returns-copy">
              <strong>30-day hassle-free returns</strong>
              <p>If you’re not totally in love with the product, we will refund you 100%.</p>
            </div>
            <div className="total-block">
              <span className="financing">as low as $19.19/mo</span>
              <div className="total-price">
                <del>{money(prices.original)}</del>
                <strong aria-label="System total">{money(prices.total)}</strong>
              </div>
            </div>
          </div>
          <p className="savings" aria-live="polite">
            Congrats! You’re saving {money(prices.savings)} on your security bundle!
          </p>
          <Button variant="checkout" disabled={items.length === 0} onClick={onCheckout}>
            Checkout
          </Button>
          <Button variant="text" className="save-link" onClick={bundle.save}>
            Save my system for later
          </Button>
          {bundle.notice && (
            <p className="save-notice" role="status">
              {bundle.notice}
            </p>
          )}
        </div>
      </div>
    </aside>
  );
}