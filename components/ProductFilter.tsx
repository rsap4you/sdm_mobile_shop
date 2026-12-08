import { API } from "./api";

export async function getPhones() {
  const url = `${API}/second-hand-mobiles`; // <- match your backend route
  const res = await fetch(url, { cache: "no-store" });

  if (!res.ok) {
    throw new Error(`Request failed: ${res.status} ${url}`);
  }
  return res.json();
}

export async function getPhone(id: string) {
  const url = `${API}/second-hand-mobiles/${id}`;
  const res = await fetch(url, { cache: "no-store" });

  if (!res.ok) return null;
  return res.json();
}