"use client";

import { useState } from "react";

import Image from "next/image";

import { affiliate } from "@/data/affiliate";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    {
      label: "Inicio",
      href: "#",
    },

    {
      label: "Productos",
      href: "#catalogo",
    },

    {
      label: "Testimonios",
      href: "#testimonios",
    },

    {
      label: "Ubicación",
      href: "#location",
    },

    {
      label: "Contacto",
      href: "#contacto",
    },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-5 pt-5">
        <div className="bg-white/75 backdrop-blur-2xl border border-white/40 shadow-xl rounded-2xl">
          <div className="flex items-center justify-between px-6 py-4">
            {/* LOGO */}
            <a
              href="#"
              className="flex items-center gap-3"
            >
              <Image
                src={affiliate.logo}
                alt="Shelo Nabel"
                width={55}
                height={55}
                className="rounded-full"
              />

              <div>
                <h2 className="font-bold text-sky-700 text-lg">
                  Shelo Nabel
                </h2>

                <p className="text-xs text-gray-500">
                  Wellness & Beauty
                </p>
              </div>
            </a>

            {/* DESKTOP NAV */}
            <nav className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
               <a
  key={item.label}
  href={item.href}
  className="text-gray-700 hover:text-sky-600 transition font-medium relative group"
>
                  {item.label}

                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-sky-500 transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden lg:block">
              <a
                href={`https://wa.me/${affiliate.phone}`}
                target="_blank"
                className="bg-green-500 hover:bg-green-600 transition-all duration-300 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:scale-105"
              >
                WhatsApp
              </a>
            </div>

            {/* MOBILE BTN */}
            <button
              onClick={() =>
                setMenuOpen(!menuOpen)
              }
              className="lg:hidden flex flex-col gap-1"
            >
              <span className="w-6 h-[2px] bg-sky-700"></span>

              <span className="w-6 h-[2px] bg-sky-700"></span>

              <span className="w-6 h-[2px] bg-sky-700"></span>
            </button>
          </div>

          {/* MOBILE MENU */}
          <div
            className={`lg:hidden overflow-hidden transition-all duration-500 ${
              menuOpen
                ? "max-h-[500px] opacity-100"
                : "max-h-0 opacity-0"
            }`}
          >
            <div className="px-6 pb-6 flex flex-col gap-5">
              {navItems.map((item) => (
                <a
  key={item.label}
  href={item.href}
                  onClick={() =>
                    setMenuOpen(false)
                  }
                  className="text-gray-700 hover:text-sky-600 transition font-medium"
                >
                  {item.label}
                </a>
              ))}

              <a
                href={`https://wa.me/${affiliate.phone}`}
                target="_blank"
                className="bg-green-500 hover:bg-green-600 transition text-center text-white px-6 py-3 rounded-full font-semibold"
              >
                Contactar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}