import { API } from "@/lib/api";
import AccessoryCard from "@/components/AccessoryCard";
export const dynamic = "force-dynamic";

export default async function Acc() {
  let items: any[] = [];
  try {
    const res = await fetch(`${API}/products`, { cache: "no-store" });
    items = await res.json();
  } catch {}

  return (
    <div className="w" style={{ padding: "40px 20px" }}>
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