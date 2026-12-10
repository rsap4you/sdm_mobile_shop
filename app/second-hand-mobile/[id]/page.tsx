import { API } from "../../../lib/api";

export default async function PhoneDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const res = await fetch(`${API}/second-hand-mobiles/${id}`, { cache: "no-store" });
  const p = await res.json();
  const phone = "917433807964";

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-8">
      <img src={p.images?.[0]} alt={p.name} className="rounded-xl w-full" />
      <div>
        <h1 className="text-3xl font-bold">{p.name}</h1>
        <p className="text-2xl font-bold mt-2">
          ₹{p.price}{" "}
          <span className="text-base line-through text-gray-500">
            ₹{p.original_price}
          </span>
        </p>

        <table className="w-full border rounded mt-4 text-sm">
          <tbody>
            {[
              ["Brand", p.brand],
              ["Condition", p.condition],
              ["Storage", p.storage],
              ["RAM", p.ram],
              ["Colour", p.colour],
            ].map(([k, v]) => (
              <tr key={k} className="border-b">
                <td className="p-3 font-semibold">{k}</td>
                <td className="p-3">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="mt-4">{p.description}</p>

        <div className="flex gap-3 mt-6">
          <a
            href={`https://wa.me/${phone}?text=${encodeURIComponent(
              "Hi, I'm interested in " + p.name
            )}`}
            className="bg-green-600 text-white px-5 py-3 rounded"
          >
            Enquire on WhatsApp
          </a>
          <a href={`tel:+${phone}`} className="border px-5 py-3 rounded">
            Call 8856998493
          </a>
        </div>
      </div>
    </div>
  );
}