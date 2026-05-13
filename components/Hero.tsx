import Image from "next/image";
import { affiliate } from "@/data/affiliate";

export default function Hero() {
  return (
    <section className="gradient-bg min-h-screen flex items-center pt-24">
      <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <div className="inline-flex items-center gap-2 bg-sky-100 text-sky-700 px-4 py-2 rounded-full text-sm mb-6">
            🌿 Productos naturales premium
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight text-sky-950">
            Belleza y bienestar natural para ti
          </h1>

          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            Descubre productos Shelo Nabel para el cuidado de tu piel,
            cabello y salud con atención personalizada.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={`https://wa.me/${affiliate.phone}`}
              target="_blank"
              className="bg-green-500 hover:bg-green-600 transition text-white px-7 py-4 rounded-full font-semibold shadow-lg"
            >
              Pedir por WhatsApp
            </a>

            <a
              href="#catalogo"
              className="border border-sky-300 hover:bg-sky-50 transition px-7 py-4 rounded-full font-semibold text-sky-700"
            >
              Ver catálogo
            </a>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-sky-300 blur-3xl opacity-30 rounded-full"></div>

            <Image
              src={affiliate.profileImage}
              alt="Ezequiel"
              width={430}
              height={430}
              className="relative rounded-[40px] object-cover shelo-shadow border-8 border-white"
            />
          </div>
        </div>
      </div>
    </section>
  );
}