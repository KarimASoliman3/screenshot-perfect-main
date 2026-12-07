import { Minus, Plus } from "lucide-react";
import { Button } from "./button";
export function QuantityStepper({
  quantity,
  label,
  onChange,
  locked = false,
}: {
  quantity: number;
  label: string;
  onChange: (delta: number) => void;
  locked?: boolean;
}) {
  return (
    <div className="quantity-stepper" role="group" aria-label={`${label} quantity`}>
      <Button
        variant="quantity"
        size="icon"
        aria-label={`Decrease ${label}`}
        disabled={locked || quantity === 0}
        onClick={() => onChange(-1)}
      >
        <Minus />
      </Button>
      <span aria-live="polite">{quantity}</span>
      <Button
        variant="quantity"
        size="icon"
        aria-label={`Increase ${label}`}
        disabled={locked}
        onClick={() => onChange(1)}
      >
        <Plus />
      </Button>
    </div>
  );
}
