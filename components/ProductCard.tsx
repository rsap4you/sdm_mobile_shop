import Link from "next/link";

export default function ProductCard({ product }: { product: any }) {
  const id = product._id ?? product.id;

  return (
    <Link
      href={`/second-hand-mobile/${id}`}
      className="rounded-xl border overflow-hidden shadow-sm hover:shadow-md transition"
    >
      <div className="relative">
        {product.is_new_arrival && (
          <span className="absolute top-2 left-2 bg-orange-500 text-xs font-bold px-2 py-1 rounded">
            New Arrival
          </span>
        )}
        <img
          src={product.images?.[0]}
          alt={product.name}
          className="w-full h-64 object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold">{product.name}</h3>
        <p className="text-lg font-bold">
          ₹{product.price}{" "}
          <span className="text-sm line-through text-gray-500">
            ₹{product.original_price}
          </span>
        </p>
      </div>
    </Link>
  );
}