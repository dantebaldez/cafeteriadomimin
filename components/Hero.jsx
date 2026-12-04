import { ArrowRight, PawPrint } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="overflow-hidden bg-[#faf9f4] px-5 py-12 md:px-12 md:py-16 lg:px-20 lg:py-20"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-[#f7e6d2] px-4 py-2 text-xs font-bold uppercase tracking-wide text-[#0b3d2e]">
            <PawPrint size={16} />
            Café, carinho & patinhas
          </p>

          <h1 className="mt-6 max-w-2xl text-5xl font-bold leading-[1.08] tracking-tight text-[#0b3d2e] sm:text-6xl lg:text-7xl">
            Seu café favorito, com espaço pra{" "}
            <span className="text-[#b4532a]">todo mundo.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-[#4b2e1f]/80">
            Um lugar gostoso para tomar seu café de todo dia, encontrar os
            amigos e aproveitar bons momentos — com as patinhas também.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#cardapio"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-[#0b3d2e] px-6 py-4 font-semibold text-white transition hover:bg-[#14553f]"
            >
              Ver o cardápio <ArrowRight size={18} />
            </a>

            <a
              href="#pet-friendly"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0b3d2e]/20 px-6 py-4 font-semibold text-[#0b3d2e] transition hover:bg-[#f7e6d2]"
            >
              <PawPrint size={18} />
              Somos pet friendly
            </a>
          </div>
        </div>

        <div
          className="relative min-h-[320px] overflow-hidden rounded-3xl bg-cover bg-center sm:min-h-[420px] lg:min-h-[500px]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1400&q=90')",
          }}
          role="img"
          aria-label="Interior acolhedor de uma cafeteria"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b3d2e]/60 via-transparent to-transparent" />

          <div className="absolute bottom-5 left-5 rounded-2xl bg-[#faf9f4] px-4 py-3 text-sm font-semibold text-[#0b3d2e] shadow-lg sm:bottom-7 sm:left-7">
            Café passado na hora, do seu jeito ☕
          </div>
        </div>
      </div>
    </section>
  );
}