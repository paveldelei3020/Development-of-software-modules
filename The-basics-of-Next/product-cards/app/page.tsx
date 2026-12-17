import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>

        <div className="mt-10 flex justify-center">
          <Link
            href="/collection"
            className="w-full sm:w-auto text-center rounded-full bg-blue-950 px-10 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors duration-200 hover:bg-blue-800"
          >
            Смотреть всю коллекцию
          </Link>
        </div>
      </div>
    </main>
  );
}