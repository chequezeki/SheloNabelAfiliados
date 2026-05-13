import Image from "next/image";

import { affiliate } from "@/data/affiliate";

import {
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
  FaTiktok,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-sky-950 text-white pt-16 pb-6">
      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-sky-500/20 blur-[120px] rounded-full"></div>

      <div className="relative max-w-6xl mx-auto px-5">
        {/* TOP */}
        <div className="grid lg:grid-cols-4 gap-10 border-b border-white/10 pb-10">
          {/* BRAND */}
          <div>
            <div className="flex items-center gap-4">
              <Image
                src={affiliate.logo}
                alt="Shelo Nabel"
                width={70}
                height={70}
                className="rounded-full"
              />

              <div>
                <h3 className="text-2xl font-bold">
                  Shelo Nabel
                </h3>

                <p className="text-sky-200 text-sm">
                  Wellness & Beauty
                </p>
              </div>
            </div>

            <p className="mt-6 text-sky-100 leading-relaxed">
              Productos naturales enfocados en bienestar,
              cuidado personal y belleza inspirados en una
              filosofía wellness moderna.
            </p>
          </div>

          {/* LINKS */}
          <div>
            <h4 className="text-xl font-semibold mb-6">
              Navegación
            </h4>

            <div className="flex flex-col gap-4 text-sky-100">
              <a
                href="#"
                className="hover:text-white transition"
              >
                Inicio
              </a>

              <a
                href="#catalogo"
                className="hover:text-white transition"
              >
                Productos
              </a>

              <a
                href="#testimonios"
                className="hover:text-white transition"
              >
                Testimonios
              </a>

              <a
                href="#location"
                className="hover:text-white transition"
              >
                Ubicación
              </a>

              <a
                href="#contacto"
                className="hover:text-white transition"
              >
                Contacto
              </a>
            </div>
          </div>

          {/* CONTACTO */}
          <div>
            <h4 className="text-xl font-semibold mb-6">
              Información
            </h4>

            <div className="space-y-4 text-sky-100">
              <p>
                📍 {affiliate.address}
              </p>

              <p>
                📞 +52 564 556 0990
              </p>

              <a
                href="https://www.shelonabel.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block hover:text-white transition"
              >
                🌐 Sitio oficial Shelo Nabel
              </a>
            </div>
          </div>

          {/* SOCIAL */}
          <div>
            <h4 className="text-xl font-semibold mb-6">
              Redes Sociales
            </h4>

            <div className="flex gap-4">
              {[
                {
                  icon: <FaInstagram />,
                  href: "https://instagram.com",
                },

                {
                  icon: <FaFacebookF />,
                  href: "https://facebook.com",
                },

                {
                  icon: <FaTiktok />,
                  href: "https://tiktok.com",
                },

                {
                  icon: <FaWhatsapp />,
                  href: `https://wa.me/${affiliate.phone}`,
                },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-2xl bg-white/10 hover:bg-sky-500 transition-all duration-300 flex items-center justify-center text-xl hover:scale-110"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-6 text-sky-300 text-sm">
          <p>
            © {new Date().getFullYear()} Shelo Nabel
            Affiliate Store. Todos los derechos reservados.
          </p>

          <p>
             <a
                href="https://www.shelonabel.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block hover:text-white transition"
              >
                Diseñado por metaflujo
              </a>
          </p>
        </div>
      </div>
    </footer>
  );
}