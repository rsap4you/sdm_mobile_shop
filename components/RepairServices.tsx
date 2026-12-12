import { SHOP } from "@/lib/shop";

// Matching image files /public/ mein rakho
export const REPAIR_SERVICES = [
  { name: "Screen Repair", image: "/screen_repair.svg", desc: "Cracked or unresponsive display, replaced same day." },
  { name: "Battery Replacement", image: "/battery_replacement.svg", desc: "Original-quality batteries, quick swap." },
  { name: "Water Damage Repair", image: "/water_damage_repair.svg", desc: "Cleaning and component-level repair." },
  { name: "Charging Port Repair", image: "/charging_point_repair.svg", desc: "Loose or dead charging port fixed." },
  { name: "Software & Data Recovery", image: "/software_data_recovery.svg", desc: "OS issues, app crashes, data recovery." },
  { name: "Camera Repair", image: "/camera_repair.svg", desc: "Blurry, cracked or non-working camera fixed." },
];

type Props = {
  title?: string;
  showSubtitle?: boolean;
  limit?: number; // sirf pehle N services dikhane ke liye (optional)
};

export default function RepairServices({
  title = "Our Services",
  showSubtitle = true,
  limit,
}: Props) {
  const list = limit ? REPAIR_SERVICES.slice(0, limit) : REPAIR_SERVICES;

  return (
    <section className="services">
      <div className="w">
        <h2 className="services-title">{title}</h2>

        {showSubtitle && (
          <p className="services-sub">
            Fast, reliable phone repairs at {SHOP.short}.
          </p>
        )}

        <div className="services-grid">
          {list.map((s) => (
            <div key={s.name} className="service-card">
              <div className="service-img">
                <img src={s.image} alt={s.name} loading="lazy" />
              </div>

              <div className="service-body">
                <h3>{s.name}</h3>
                <p>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}