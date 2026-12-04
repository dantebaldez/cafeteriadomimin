import { ArrowRight, PawPrint } from "lucide-react";

export default function PetFriendlySection() {
  return (
    <section
      id="pet-friendly"
      className="bg-white px-5 py-16 md:px-12 md:py-20"
    >
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl bg-[#0b3d2e] text-white md:grid-cols-2">
        <div
          className="relative min-h-[300px] bg-cover bg-center md:min-h-[440px]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=1200&q=85')",
          }}
          role="img"
          aria-label="Cachorro aproveitando um passeio"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#062f24]/40 to-transparent" />
        </div>

        <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
          <p className="flex items-center gap-2 text-sm font-bold text-[#f1c477]">
            <PawPrint size={19} />
            Um recado do Mimin
          </p>

          <h2 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">
            Pode trazer seu humano também!
          </h2>

          <p className="mt-5 text-base leading-7 text-white/85">
            Aqui, todo mundo é bem-vindo! Pode chegar com seu cachorro, aproveitar um café gostoso e curtir um momento especial juntinho dele. Afinal, café bom é aquele que a gente compartilha!
          </p>

          <a
            href="#visite"
            className="mt-7 inline-flex w-fit items-center gap-3 rounded-full bg-[#f7e6d2] px-5 py-3 font-semibold text-[#0b3d2e] transition hover:bg-white"
          >
            Venha conhecer <ArrowRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}