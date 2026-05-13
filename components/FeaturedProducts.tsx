import { products } from "@/data/products";
import ProductCard from "./ProductCard";

export default function FeaturedProducts() {
  const featured = products.slice(0, 4);

  return (
    <section className="py-10 px-4">
      <h2 className="text-xl font-bold mb-6">Productos Destacados</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {featured.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}