import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, Shield } from "lucide-react";
import { useBundle } from "@/hooks/useBundle";
import { BuilderAccordion } from "@/components/builder/BuilderAccordion";
import { ReviewPanel } from "@/components/review/ReviewPanel";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import type { Product } from "@/types/bundle";
import { images } from "@/data/catalog";
import { money, totals } from "@/utils/pricing";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Wyze | Build your security system" },
      {
        name: "description",
        content:
          "Build your personalized Wyze security bundle with cameras, sensors, accessories, and Cam Unlimited.",
      },
      { property: "og:title", content: "Wyze | Build your security system" },
      {
        property: "og:description",
        content:
          "Choose your cameras and protection, and review your personalized security system.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});
function Index() {
  const bundle = useBundle();
  const [detail, setDetail] = useState<Product | null>(null);
  const [checkout, setCheckout] = useState(false);
  return (
    <main className="bundle-page">
      <h2 className="mobile-heading">Let’s get started!</h2>
      <div className="bundle-layout">
        <BuilderAccordion bundle={bundle} onLearnMore={setDetail} />
        <ReviewPanel bundle={bundle} onCheckout={() => setCheckout(true)} />
      </div>
      <Dialog
        open={detail !== null}
        onOpenChange={(open) => {
          if (!open) setDetail(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{detail?.name}</DialogTitle>
            <DialogDescription>{detail?.description}</DialogDescription>
          </DialogHeader>
          {detail && (
            <>
              {detail.image === "plan" ? (
                <Shield className="detail-plan" />
              ) : (
                <img className="detail-image" src={images[detail.image]} alt={detail.name} />
              )}
              <p className="detail-price">
                {detail.price ? money(detail.price) : "FREE"}
                {detail.category === "Plan" ? "/mo" : ""}
              </p>
              <Button onClick={() => setDetail(null)}>Continue building</Button>
            </>
          )}
        </DialogContent>
      </Dialog>
      <Dialog open={checkout} onOpenChange={setCheckout}>
        <DialogContent>
          <DialogHeader>
            <CheckCircle2 className="confirmation-icon" />
            <DialogTitle>Your system is ready!</DialogTitle>
            <DialogDescription>
              Your personalized security bundle totals {money(totals(bundle.state).total)}. This is
              a checkout demonstration; no payment has been taken.
            </DialogDescription>
          </DialogHeader>
          <Button onClick={() => setCheckout(false)}>Back to my system</Button>
        </DialogContent>
      </Dialog>
    </main>
  );
}
