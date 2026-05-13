export default function SeoSchema() {
  const schema = {
    "@context": "https://schema.org",

    "@type": "LocalBusiness",

    name: "Shelo Nabel CDMX",

    image: "/img/logo.png",

    address: {
      "@type": "PostalAddress",

      streetAddress:
        "Campeche 45",

      addressLocality:
        "Roma Sur",

      addressRegion:
        "CDMX",

      addressCountry:
        "MX",
    },

    telephone:
      "+525645560990",

    url:
      "https://tudominio.com",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema),
      }}
    />
  );
}