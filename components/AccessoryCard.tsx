import Link from "next/link";
import { API_ROOT } from "@/lib/accessoriesApi";

// Cloudinary (http...) URL ho to as-is, warna backend ka relative path ho to root laga do
export function imgUrl(src?: string) {
  if (!src) return "";
  return src.startsWith("http") ? src : API_ROOT + src;
}

export default function AccessoryCard({ product: p }: { product: any }) {
  const img = imgUrl(p.image);
  const outOfStock = p.inStock === false;

  return (
    <Link
      href={`/accessories/${p._id}`}
      className="group block overflow-hidden rounded-xl border border-line bg-panel no-underline transition duration-200 hover:-translate-y-1 hover:border-pink hover:shadow-lg hover:shadow-pink/10"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-white/5">
        {img ? (
          <img
            src={img}
            alt={p.name}
            loading="lazy"
            className="h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-mute">
            No image
          </div>
        )}

        {outOfStock && (
          <span className="absolute left-2 top-2 rounded-md bg-black/70 px-2 py-1 text-xs font-semibold text-white">
            Out of stock
          </span>
        )}
      </div>

      <div className="p-4">
        {p.category && (
          <small className="text-xs uppercase tracking-wide text-mute">
            {p.category}
          </small>
        )}
        <h3 className="mt-1 line-clamp-2 text-base font-semibold text-fg">
          {p.name}
        </h3>

        <p className="mt-2 text-lg font-bold text-fg">
          ₹{p.price}{" "}
          {p.original_price > p.price && (
            <span className="text-sm font-normal text-mute line-through">
              ₹{p.original_price}
            </span>
          )}
        </p>
      </div>
    </Link>
  );
}