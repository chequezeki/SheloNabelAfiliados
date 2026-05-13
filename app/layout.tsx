import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title:
    "Shelo Nabel CDMX | Productos Naturales y Wellness",
    
  description:
    "Compra productos Shelo Nabel en CDMX. Shampoo de cola de caballo, baba de caracol, jabones naturales y suplementos wellness.",

  keywords: [
    "Shelo Nabel",
    "productos naturales",
    "wellness",
    "belleza natural",
    "shampoo cola de caballo",
    "baba de caracol",
    "CDMX",
    "Roma Sur",
  ],

  authors: [
    {
      name: "Ezequiel Olivera Reyes",
    },
  ],

  creator: "Ezequiel Olivera Reyes",

  metadataBase: new URL(
    "https://tudominio.com"
  ),

  openGraph: {
    title:
      "Shelo Nabel Wellness CDMX",
    description:
      "Productos naturales Shelo Nabel para salud y belleza.",

    url: "https://tudominio.com",

    siteName: "Shelo Nabel CDMX",

    locale: "es_MX",

    type: "website",

    images: [
      {
        url: "/img/logo.png",
        width: 1200,
        height: 630,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Shelo Nabel Wellness CDMX",

    description:
      "Productos naturales para belleza y bienestar.",

    images: ["/img/logo.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}