import ProductCard from "@/components/ProductCard";
import { getPhones } from "@/lib/secondHandApi";

export default async function SecondHandPage() {
  const phones = await getPhones();

  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-center mb-8">Second-hand Mobiles</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {phones.map((p: any) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}