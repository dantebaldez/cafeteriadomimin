import { Camera, Clock3, MapPin, MessageCircle } from "lucide-react";

export default function VisitSection() {
  return (
    <section
      id="visite"
      className="bg-[#f7e6d2] px-5 py-16 md:px-12 md:py-20"
    >
      <div className="mx-auto max-w-6xl rounded-3xl bg-[#0b3d2e] p-6 text-white sm:p-10">
        <p className="text-sm font-bold text-[#f1c477]">
          A casa é sua
        </p>

        <h2 className="mt-3 max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">
          Vem tomar um café com o Mimin.
        </h2>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-white/10 p-5">
            <MapPin size={22} className="text-[#f1c477]" />
            <h3 className="mt-4 font-bold">Onde estamos</h3>
            <p className="mt-2 text-sm text-white/85">
              Rua do Mimin, 123 — Brasília, DF
            </p>
            <p className="mt-2 text-xs text-white/60">
              O verdadeiro endereço são os amigos que fazemos no caminho.
            </p>
          </div>

          <div className="rounded-2xl bg-white/10 p-5">
            <Clock3 size={22} className="text-[#f1c477]" />
            <h3 className="mt-4 font-bold">Quando estamos abertos</h3>
            <p className="mt-2 text-sm text-white/85">
              Segunda a domingo, 24 horas
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href="https://www.instagram.com/cafedomimin/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f7e6d2] px-5 py-3 font-semibold text-[#0b3d2e] transition hover:bg-white"
          >
            <Camera size={18} />
            @cafedomimin
          </a>

          <a
            href="https://wa.me/5561123456789"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
          >
            <MessageCircle size={18} />
            WhatsApp: (61) 12345-6789
          </a>
        </div>

        <p className="mt-5 text-xs text-white/60">
          Dados de contato demonstrativos.
        </p>
      </div>
    </section>
  );
}