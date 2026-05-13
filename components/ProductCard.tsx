import Image from "next/image";
import { affiliate } from "@/data/affiliate";
import { generateWhatsAppLink } from "@/lib/whatsapp";

export default function ProductCard({
  product,
}: any) {
  const link = generateWhatsAppLink(
    affiliate.phone,
    product.nombre
  );

  return (
    <div className="bg-white rounded-3xl overflow-hidden shelo-shadow hover:-translate-y-2 transition duration-300">
      <div className="relative h-72">
        <Image
          src={product.imagen}
          alt={product.nombre}
          fill
          className="object-cover"
        />

        {product.etiqueta && (
          <div className="absolute top-4 left-4 bg-sky-500 text-white text-xs px-3 py-1 rounded-full">
            {product.etiqueta}
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-sky-950">
          {product.nombre}
        </h3>

        <p className="mt-3 text-gray-600">
          {product.descripcion}
        </p>

        <a
          href={link}
          target="_blank"
          className="mt-5 inline-block w-full bg-green-500 hover:bg-green-600 transition text-center text-white py-3 rounded-2xl font-semibold"
        >
          Pedir por WhatsApp
        </a>
      </div>
    </div>
  );
}