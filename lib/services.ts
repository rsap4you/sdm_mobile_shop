import { Smartphone, Headphones, Wrench, Truck, Tag, Sparkles, LucideIcon } from "lucide-react";

export type Service = {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
  enabled: boolean; // set false to hide without deleting
};

export const SERVICES: Service[] = [
  { id: "buy",         label: "Buy Phone",     href: "/second-hand-mobile", icon: Smartphone, enabled: true },
  { id: "accessories", label: "Accessories",   href: "/accessories",        icon: Headphones, enabled: true },
  { id: "repair",      label: "Repair Phone",  href: "/repair",             icon: Wrench,     enabled: true },
  { id: "pickup",      label: "Pickup & Drop", href: "/bookrepair",         icon: Truck,      enabled: true },
  { id: "offers",      label: "Daily Offers",  href: "/offers",             icon: Tag,        enabled: true },
  { id: "new",         label: "New Arrivals",  href: "/second-hand-mobile?sort=new", icon: Sparkles, enabled: true },
];