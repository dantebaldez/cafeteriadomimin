import Image from "next/image";
import { ArrowRight, PawPrint } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#faf9f4] text-[#4b2e1f]">
      <header className="flex items-center justify-between border-b border-[#0b3d2e]/10 px-6 py-4 md:px-12">
        <a href="#inicio" className="flex items-center gap-3 text-[#0b3d2e]">
					<Image
						src="/logo-cafe-do-mimin.png"
						alt="Logo do Café do Mimin"
						width={80}
						height={80}
						className="size-16 shrink-0 rounded-full border-2 border-[#d4a156] object-cover shadow-sm md:size-20"
						priority
					/>

					<span className="font-serif text-xl md:text-2xl">
						Café do <strong className="font-semibold">Mimin</strong>
					</span>
				</a>

        <nav className="hidden items-center gap-8 text-sm text-[#0b3d2e] md:flex">
          <a href="#cardapio" className="hover:text-[#c5873d]">
            Cardápio
          </a>
          <a href="#sobre" className="hover:text-[#c5873d]">
            Nossa história
          </a>
          <a href="#pet-friendly" className="hover:text-[#c5873d]">
            Pet friendly
          </a>
          <a
            href="#visite"
            className="flex items-center gap-2 rounded-full bg-[#0b3d2e] px-5 py-3 text-[#f7e6d2] transition hover:bg-[#14553f]"
          >
            Encontre seu Mimin <ArrowRight size={16} />
          </a>
        </nav>

        <PawPrint className="text-[#0b3d2e] md:hidden" size={24} />
      </header>

      <section
        id="inicio"
        className="grid min-h-[640px] items-center gap-12 bg-[#0b3d2e] px-6 py-16 text-[#f7e6d2] md:grid-cols-2 md:px-12 lg:px-20"
      >
        <div className="max-w-xl">
          <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#d4a156]">
            <span className="h-px w-8 bg-[#d4a156]" />
            Café, carinho &amp; patinhas
          </p>

          <h1 className="font-serif text-5xl leading-[1.05] tracking-tight md:text-7xl">
            O seu lugar favorito tem{" "}
            <em className="text-[#d4a156]">cheirinho de café.</em>
          </h1>

          <p className="mt-6 max-w-md text-sm leading-7 text-[#f7e6d2]/80">
            Uma pausa gostosa, café passado na hora e bons momentos para
            compartilhar — de quatro patas também.
          </p>

          <a
            href="#cardapio"
            className="mt-8 inline-flex items-center gap-4 rounded-full bg-[#f7e6d2] px-6 py-4 text-sm font-semibold text-[#0b3d2e] transition hover:bg-white"
          >
            Descubra o cardápio <ArrowRight size={17} />
          </a>
        </div>

        <div
          className="relative min-h-[360px] overflow-hidden rounded-t-[48%] bg-cover bg-center md:min-h-[500px]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1400&q=90')",
          }}
          role="img"
          aria-label="Interior acolhedor de uma cafeteria"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#062f24]/60 via-transparent to-transparent" />

          <div className="absolute bottom-6 left-6 flex items-center gap-3 text-sm text-[#f7e6d2]">
            <PawPrint size={19} className="text-[#d4a156]" />
            Um cantinho pra todo mundo
          </div>
        </div>
      </section>
			<section id="cardapio" className="bg-[#faf9f4] px-6 py-20 md:px-12 lg:px-20">
  <div className="mx-auto max-w-6xl">
    <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#0b3d2e]">
      <span className="h-px w-8 bg-[#b4532a]" />
      Uma pausa bem servida
    </p>

    <div className="mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <h2 className="max-w-2xl font-serif text-4xl leading-tight text-[#0b3d2e] md:text-6xl">
        Seu próximo favorito{" "}
        <em className="text-[#b4532a]">está aqui.</em>
      </h2>

      <a
        href="#visite"
        className="inline-flex items-center gap-2 self-start border-b border-[#b4532a] pb-2 text-sm font-semibold text-[#0b3d2e] md:self-auto"
      >
        Venha conhecer <ArrowRight size={16} />
      </a>
    </div>

    <div className="mt-10 grid gap-7 md:grid-cols-3">
      <article>
        <div
          className="h-64 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=900&q=85')",
          }}
          role="img"
          aria-label="Café espresso servido em uma xícara"
        />
        <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-[#b4532a]">
          Café especial
        </p>
        <h3 className="mt-2 font-serif text-2xl text-[#0b3d2e]">
          Espresso Mimin
        </h3>
        <p className="mt-2 text-sm leading-6 text-[#4b2e1f]/75">
          Um café encorpado para começar a sua pausa.
        </p>
      </article>

      <article>
        <div
          className="h-64 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85')",
          }}
          role="img"
          aria-label="Café latte com leite vaporizado"
        />
        <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-[#b4532a]">
          Feito na hora
        </p>
        <h3 className="mt-2 font-serif text-2xl text-[#0b3d2e]">
          Latte da casa
        </h3>
        <p className="mt-2 text-sm leading-6 text-[#4b2e1f]/75">
          Café e leite cremoso, preparados com carinho.
        </p>
      </article>

      <article>
        <div
          className="h-64 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85')",
          }}
          role="img"
          aria-label="Pães e doces frescos de cafeteria"
        />
        <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-[#b4532a]">
          Da vitrine
        </p>
        <h3 className="mt-2 font-serif text-2xl text-[#0b3d2e]">
          Doce companhia
        </h3>
        <p className="mt-2 text-sm leading-6 text-[#4b2e1f]/75">
          Uma delícia para acompanhar o seu café favorito.
        </p>
      </article>
    </div>
  </div>
</section>
    </main>
  );
}