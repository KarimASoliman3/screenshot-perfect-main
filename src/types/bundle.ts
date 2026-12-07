export type Category = "Cameras" | "Sensors" | "Accessories" | "Plan";
export interface Variant {
  id: string;
  name: string;
  color: string;
}
export interface Product {
  id: string;
  name: string;
  category: Category;
  step: number;
  description: string;
  image: string;
  price: number;
  compareAt: number;
  discount?: number;
  variants: Variant[];
  defaultQuantities: Record<string, number>;
  required?: boolean;
}
export interface BundleState {
  quantities: Record<string, Record<string, number>>;
  variants: Record<string, string>;
  activeStep: number | null;
}
export interface BundleItem {
  product: Product;
  variantId: string;
  variantName: string;
  quantity: number;
}
