import { affiliate } from "@/data/affiliate";

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${affiliate.phone}`}
      target="_blank"
      className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 transition text-white w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-2xl"
    >
      💬
    </a>
  );
}