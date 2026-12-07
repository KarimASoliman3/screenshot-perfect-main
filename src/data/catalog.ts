import raw from "./products.json";
import type { Product } from "@/types/bundle";
import v4 from "@/assets/cam-v4.png";
import pan from "@/assets/cam-pan.png";
import floodlight from "@/assets/floodlight.png";
import doorbell from "@/assets/doorbell.png";
import battery from "@/assets/battery.png";
import motion from "@/assets/motion.png";
import hub from "@/assets/hub.png";
import microsd from "@/assets/microsd.png";
export const products = raw as Product[];
export const images: Record<string, string> = {
  "cam-v4": v4,
  "cam-pan": pan,
  floodlight: floodlight,
  doorbell: doorbell,
  battery: battery,
  motion: motion,
  hub: hub,
  microsd: microsd,
};
export const steps = [
  "Choose your cameras",
  "Choose your plan",
  "Choose your sensors",
  "Add extra protection",
];
