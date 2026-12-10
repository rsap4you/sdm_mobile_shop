import { API } from "@/lib/api";
import { SHOP } from "@/lib/shop";
import AccessoryCard from "@/components/AccessoryCard";

export const dynamic = "force-dynamic";

// Static services list. Matching image files /public/ mein rakho
const SERVICES = [
  { name: "Screen Repair", image: "/screen_repair.svg", desc: "Cracked or unresponsive display, replaced same day." },
  { name: "Battery Replacement", image: "/battery_replacement.svg", desc: "Original-quality batteries, quick swap." },
  { name: "Water Damage Repair", image: "/water_damage_repair.svg", desc: "Cleaning and component-level repair." },
  { name: "Charging Port Repair", image: "/charging_point_repair.svg", desc: "Loose or dead charging port fixed." },
  { name: "Software & Data Recovery", image: "/software_data_recovery.svg", desc: "OS issues, app crashes, data recovery." },
  { name: "Camera Repair", image: "/camera_repair.svg", desc: "Blurry, cracked or non-working camera fixed." },
];

export default async function Acc() {
  let items: any[] = [];
  try {
   const res = await fetch(`${API}/products`, { cache: "no-store" });
    items = await res.json();
  } catch {}

  return (
    <div className="w" style={{ padding: "40px 20px" }}>
      {/* ---- Our Services (static) ---- */}
      <h1 style={{ fontSize: "2.2rem" }}>Our Services</h1>
      <p className="sub">Fast, reliable phone repairs at {SHOP.short}.</p>
      <div className="grid">
        {SERVICES.map((s) => (
          <div className="card p" key={s.name}>
            <img
              src={s.image}
              alt={s.name}
              style={{ width: "100%", borderRadius: 6, aspectRatio: "4/3", objectFit: "cover" }}
            />
            <b>{s.name}</b>
            <div style={{ fontSize: "0.9rem", color: "#666" }}>{s.desc}</div>
          </div>
        ))}
      </div>

      {/* ---- Accessories (from backend) ---- */}
      <div className="mt-12 text-center">
        <h1 style={{ fontSize: "2.2rem" }}>Accessories</h1>
        <p className="sub mx-auto">
          Prices are for pickup at the shop. WhatsApp us to reserve an item.
        </p>
      </div>

      {items.length === 0 ? (
        <p className="mt-6 text-center">
          No accessories listed yet. Ask us on WhatsApp for what is in stock.
        </p>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((p) => (
            <AccessoryCard key={p._id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}