import { affiliate } from "@/data/affiliate";

export default function Location() {
  return (
    <section 
    id="location"
    className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5">
        <div className="text-center">
          <p className="text-sky-500 font-semibold">
            UBICACIÓN
          </p>

          <h2 className="text-4xl font-bold text-sky-950 mt-3">
            Encuéntranos
          </h2>
        </div>

        <div className="mt-14 overflow-hidden rounded-3xl shelo-shadow">
          <iframe
            src={affiliate.mapEmbed}
            className="w-full h-[450px]"
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </section>
  );
}