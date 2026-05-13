import { products } from "@/data/products";
import ProductCard from "./ProductCard";

export default function Promo() {
  const product = products[0];

  return (
    <section className="py-10 px-4">
      <h2 className="text-xl font-bold mb-6">Promoción</h2>
      <ProductCard product={product} />
    </section>
  );
}