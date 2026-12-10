import Link from "next/link";
import { notFound } from "next/navigation";
import { SHOP } from "@/lib/shop";
import { imgUrl } from "@/components/AccessoryCard";
import { fetchProduct } from "@/lib/accessoriesApi";

export const dynamic = "force-dynamic";

export default async function AccessoryDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const p = await fetchProduct(id);
  if (!p) notFound();

  const img = imgUrl(p.image);
  const outOfStock = p.inStock === false;

  // Sirf wahi rows dikhao jinki value hai
  const rows = [
    ["Category", p.category],
    ["Brand", p.brand],
    ["Availability", outOfStock ? "Out of stock" : "In stock"],
  ].filter(([, v]) => v);

  return (
    <div className="mx-auto grid max-w-5xl gap-8 px-4 py-10 md:grid-cols-2">
      <div className="overflow-hidden rounded-xl border border-line bg-white/5">
        {img ? (
          <img src={img} alt={p.name} className="w-full object-contain p-4" />
        ) : (
          <div className="flex aspect-square items-center justify-center text-mute">
            No image
          </div>
        )}
      </div>

      <div>
        <Link href="/accessories" className="text-sm text-mute no-underline hover:text-fg">
          ← Back to accessories
        </Link>

        <h1 className="mt-3 text-3xl font-bold">{p.name}</h1>

        <p className="mt-2 text-2xl font-bold">
          ₹{p.price}{" "}
          {p.original_price > p.price && (
            <span className="text-base font-normal text-mute line-through">
              ₹{p.original_price}
            </span>
          )}
        </p>

        <table className="mt-4 w-full rounded border border-line text-sm">
          <tbody>
            {rows.map(([k, v]) => (
              <tr key={k}>
                <td className="p-3 font-semibold">{k}</td>
                <td className="p-3">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {p.description && <p className="mt-4 text-mute">{p.description}</p>}

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={
              SHOP.wa +
              "?text=" +
              encodeURIComponent("Hi, is " + p.name + " available?")
            }
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa"
          >
            Enquire on WhatsApp
          </a>
          <a href={"tel:" + SHOP.phone} className="btn alt">
            Call {SHOP.phone}
          </a>
        </div>
      </div>
    </div>
  );
}