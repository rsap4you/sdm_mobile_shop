import { API } from "@/lib/api";

// API chahe "http://localhost:5000" ho ya "http://localhost:5000/api",
// dono ke liye saare possible base URLs try kiye jayenge.
export const API_ROOT = API.replace(/\/api\/?$/, "");

const unique = (list: string[]) => Array.from(new Set(list));

// Node 18+ par "localhost" kabhi IPv6 (::1) par jata hai jabki Express IPv4 par
// sun raha hota hai. Isliye 127.0.0.1 wala version bhi try karte hain.
const BASES = unique(
  [API, API_ROOT + "/api", API_ROOT].flatMap((b) => [
    b,
    b.replace("localhost", "127.0.0.1"),
  ])
);

const errText = (e: any) =>
  (e?.cause?.code || e?.cause?.message || e?.message || "unknown error") + "";

// Saare products. Jo URL chala wo `log` mein dikhega (debugging ke liye).
export async function fetchProducts() {
  const log: string[] = [];

  for (const base of BASES) {
    const url = `${base}/products`;
    try {
      const res = await fetch(url, { cache: "no-store" });
      const type = res.headers.get("content-type") || "";

      if (!res.ok || !type.includes("json")) {
        log.push(`${url} -> ${res.status}`);
        continue;
      }

      const data = await res.json();
      const items: any[] = Array.isArray(data)
        ? data
        : data.products || data.data || [];

      log.push(`${url} -> OK, ${items.length} products`);
      return { items, log };
    } catch (e) {
      log.push(`${url} -> ${errText(e)}`);
    }
  }

  return { items: [] as any[], log };
}

// Ek product (detail page ke liye)
export async function fetchProduct(id: string) {
  for (const base of BASES) {
    try {
      const res = await fetch(`${base}/products/${id}`, { cache: "no-store" });
      const type = res.headers.get("content-type") || "";
      if (res.ok && type.includes("json")) return await res.json();
      if (res.status === 404 && type.includes("json")) return null; // product sach mein nahi hai
    } catch {}
  }
  return null;
}