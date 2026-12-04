import Image from "next/image";
import { ArrowRight, PawPrint } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="sobre" className="bg-white px-5 py-16 md:px-12 md:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 rounded-3xl bg-[#f7e6d2] p-6 md:grid-cols-2 md:p-10 lg:gap-16">
        <div className="relative mx-auto w-full max-w-xs">
          <Image
            src="/logo-cafe-do-mimin.png"
            alt="Ilustração do Mimin, golden retriever e dono da cafeteria"
            width={400}
            height={400}
            className="aspect-square w-full rounded-full border-4 border-white object-cover shadow-md"
          />

          <div className="absolute -bottom-3 right-0 flex items-center gap-2 rounded-full bg-white px-4 py-3 font-semibold text-[#0b3d2e] shadow-md">
            <PawPrint size={18} />
            Au, prazer!
          </div>
        </div>

        <div>
          <p className="text-sm font-bold text-[#b4532a]">
            Oi, eu sou o Armin, mas você pode me chamar de Mimin!
          </p>

          <h2 className="mt-3 text-4xl font-bold leading-tight text-[#0b3d2e] md:text-5xl">
            Um golden retriever que é{" "}
            <span className="text-[#b4532a]">dono deste café.</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-[#4b2e1f]/80">
            Meu papai prepara o café e as delícias, e também fico responsável pelo
            clima: simpatia, rabinho abanando e carinho para todo mundo.
          </p>

          <p className="mt-4 text-base leading-7 text-[#4b2e1f]/80">
            Quero que cada visita seja uma pausa gostosa e que todos se sintam em casa.
          </p>

          <a
            href="#cardapio"
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#0b3d2e] px-5 py-3 font-semibold text-white transition hover:bg-[#14553f]"
          >
            Ver o meu cardápio <ArrowRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}