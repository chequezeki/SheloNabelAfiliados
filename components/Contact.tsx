import {
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
  FaTiktok,
} from "react-icons/fa";

import { affiliate } from "@/data/affiliate";

export default function Contact() {
  const socials = [
    {
      name: "Instagram",
      icon: <FaInstagram size={28} />,
      href: "https://instagram.com/",
      color:
        "from-pink-500 via-red-500 to-yellow-500",
    },

    {
      name: "Facebook",
      icon: <FaFacebookF size={28} />,
      href: "https://facebook.com/",
      color: "from-blue-500 to-blue-700",
    },

    {
      name: "TikTok",
      icon: <FaTiktok size={28} />,
      href: "https://tiktok.com/",
      color: "from-black to-gray-800",
    },

    {
      name: "WhatsApp",
      icon: <FaWhatsapp size={28} />,
      href: `https://wa.me/${affiliate.phone}`,
      color: "from-green-500 to-green-700",
    },
  ];

  return (
    <section
      id="contacto"
      className="py-28 bg-gradient-to-b from-sky-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-5">
        <div className="text-center">
          <p className="text-sky-500 font-semibold tracking-[0.3em] uppercase">
            Contacto
          </p>

          <h2 className="text-4xl md:text-6xl font-bold text-sky-950 mt-4">
            Conecta conmigo
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-3xl p-[1px] bg-gradient-to-br from-sky-100 to-sky-200 hover:scale-105 transition-all duration-500"
            >
              <div className="bg-white rounded-3xl p-8 h-full flex flex-col items-center justify-center text-center">
                <div
                  className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${social.color} text-white flex items-center justify-center shadow-xl`}
                >
                  {social.icon}
                </div>

                <h3 className="mt-6 text-xl font-bold text-sky-950">
                  {social.name}
                </h3>

                <p className="mt-2 text-gray-500">
                  Abrir perfil
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}