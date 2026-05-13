"use client";

import { useState } from "react";

import { products } from "@/data/products";
import ProductCard from "./ProductCard";

import { Swiper, SwiperSlide } from "swiper/react";

import {
  Navigation,
  Pagination,
  Autoplay,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Catalog() {
  const [filter, setFilter] = useState("Todos");

  const filtered =
    filter === "Todos"
      ? products
      : products.filter(
          (p) => p.categoria === filter
        );

  return (
    <section
      id="catalogo"
      className="py-28 bg-gradient-to-b from-white to-sky-50 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5">
        {/* HEADER */}
        <div className="text-center">
          <p className="text-sky-500 font-semibold tracking-[0.3em] uppercase">
            Catálogo
          </p>

          <h2 className="text-4xl md:text-6xl font-bold text-sky-950 mt-4">
            Productos Premium
          </h2>

          <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
            Descubre productos naturales para el cuidado
            personal, bienestar y belleza Shelo Nabel.
          </p>
        </div>

        {/* BOTÓN */}
        <div className="flex justify-center mt-10">
          <a
            href="https://drive.google.com/file/d/1n41jQAn7kGAf5gTJmM3Xt6DvfxHY0MEY/view"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden bg-sky-500 hover:bg-sky-600 transition-all duration-500 text-white px-8 py-4 rounded-full font-semibold shadow-2xl hover:scale-105"
          >
            <span className="relative z-10 flex items-center gap-3">
              📘 Ver catálogo completo
            </span>

            <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition duration-500"></div>
          </a>
        </div>

        {/* FILTROS */}
        <div className="flex justify-center flex-wrap gap-4 mt-14">
          {["Todos", "Cabello", "Piel", "Salud"].map(
            (cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-3 rounded-full border transition-all duration-300 font-medium ${
                  filter === cat
                    ? "bg-sky-500 text-white border-sky-500 shadow-lg scale-105"
                    : "bg-white border-sky-100 text-sky-700 hover:bg-sky-50"
                }`}
              >
                {cat}
              </button>
            )
          )}
        </div>

        {/* SLIDER */}
        <div className="mt-20">
          <Swiper
            modules={[
              Navigation,
              Pagination,
              Autoplay,
            ]}
            spaceBetween={30}
            navigation
            pagination={{
              clickable: true,
            }}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
            }}
            speed={900}
            loop={filtered.length > 4}
            grabCursor={true}
            breakpoints={{
              0: {
                slidesPerView: 1,
              },

              640: {
                slidesPerView: 2,
              },

              1024: {
                slidesPerView: 4,
              },
            }}
            className="premium-products-slider"
          >
            {filtered.map((product) => (
              <SwiperSlide key={product.id}>
                <div className="h-full hover:-translate-y-3 transition duration-500">
                  <ProductCard product={product} />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}