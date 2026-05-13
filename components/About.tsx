import { affiliate } from "@/data/affiliate";

export default function About() {
  return (
    <section className="py-10 px-4 text-center">
      <h2 className="text-xl font-bold mb-6">Sobre mí</h2>

      <p>
        Soy {affiliate.name}, apasionado por el bienestar natural. Te ayudo a
        encontrar productos ideales para tu salud y cuidado personal.
      </p>
    </section>
  );
}