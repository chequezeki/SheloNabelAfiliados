export default function Testimonials() {
  const testimonials = [
    {
      name: "María G.",
      text: "Excelente atención y productos increíbles.",
    },

    {
      name: "Andrea R.",
      text: "Mi piel mejoró muchísimo después de usarlos.",
    },

    {
      name: "Carlos M.",
      text: "La atención por WhatsApp fue rápida y profesional.",
    },
  ];

  return (
    <section 
    id="testimonios"
    className="py-24 bg-sky-50">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center">
          <p className="text-sky-500 font-semibold">
            TESTIMONIOS
          </p>

          <h2 className="text-4xl font-bold text-sky-950 mt-3">
            Clientes felices
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-14">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-3xl p-8 shelo-shadow"
            >
              <div className="text-yellow-400 text-2xl">
                ★★★★★
              </div>

              <p className="mt-5 text-gray-600 leading-relaxed">
                "{t.text}"
              </p>

              <h4 className="mt-5 font-bold text-sky-950">
                {t.name}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}