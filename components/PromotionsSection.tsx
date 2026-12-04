import {
  ArrowRight,
  CalendarDays,
  Coffee,
  Gift,
  PawPrint,
  Percent,
} from "lucide-react";

const outrasPromocoes = [
  {
    nome: "Combo Domimingo",
    descricao: "Café, pão de queijo e croissant com preço especial.",
    Icone: Coffee,
  },
  {
    nome: "Mimo do Mimin",
    descricao: "Todo cachorro visitante ganha um petisco.",
    Icone: Gift,
  },
  {
    nome: "Domimingo em Dobro",
    descricao:
      "Na compra de dois cafés selecionados, o segundo sai com 50% de desconto.",
    Icone: Percent,
  },
  {
    nome: "Passaporte Domimingo",
    descricao:
      "Ganhe um carimbo por domingo visitado. No quinto, o combo é por conta da casa.",
    Icone: CalendarDays,
  },
];

export default function PromotionsSection() {
  return (
    <section
      id="promocoes"
      className="bg-[#faf9f4] px-5 py-16 md:px-12 md:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
					<p className="text-sm font-bold uppercase tracking-wide text-[#0b3d2e]">
						Todo domingo tem
					</p>

					<h2
						aria-label="Domimingo"
						className="flex gap-0 text-5xl font-black leading-none tracking-tight sm:text-7xl md:text-8xl"
					>
						<span className="text-[#0b3d2e]">Do</span>
						<span className="text-[#c5873d]">Mimin</span>
						<span className="text-[#b4532a]">go</span>
					</h2>

					<p className="mt-4 text-lg font-semibold text-[#4b2e1f]">
						Seu domingo com café, carinho e seu melhor amigo.
					</p>
				</div>

        <div className="grid gap-7 rounded-3xl bg-[#0b3d2e] p-6 text-white sm:p-8 md:grid-cols-2 md:items-center md:p-10">
          <div>
            <p className="text-sm font-bold text-[#f1c477]">
              Promoção principal
            </p>

            <h3 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
              Seu café da manhã com o melhor amigo!
            </h3>

            <p className="mt-4 text-sm leading-6 text-white/80">
              No Domimingo, tem motivo extra para começar o dia junto do seu
              companheiro de quatro patas.
            </p>

            <a
              href="#cardapio"
              className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#f7e6d2] px-5 py-3 font-semibold text-[#0b3d2e] transition hover:bg-white"
            >
              Ver o cardápio <ArrowRight size={17} />
            </a>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#f1c477] text-[#0b3d2e]">
                <Percent size={21} />
              </span>
              <p className="text-sm leading-6">
                <strong>15% de desconto</strong> em combos de café da manhã.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#f1c477] text-[#0b3d2e]">
                <PawPrint size={21} />
              </span>
              <p className="text-sm leading-6">
                Um <strong>petisco especial</strong> para os cachorrinhos
                visitantes.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#f1c477] text-[#0b3d2e]">
                <Gift size={21} />
              </span>
              <p className="text-sm leading-6">
                Um <strong>mimo surpresa</strong> para quem vier com seu
                doguinho.
              </p>
            </div>
          </div>
        </div>

        <h3 className="mt-12 text-2xl font-bold text-[#0b3d2e] sm:text-3xl">
          Outras ideias para o Domimingo
        </h3>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {outrasPromocoes.map(({ nome, descricao, Icone }) => (
            <article
              key={nome}
              className="rounded-3xl border border-[#0b3d2e]/10 bg-white p-5 shadow-sm"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-[#f7e6d2] text-[#b4532a]">
                <Icone size={23} />
              </span>

              <h4 className="mt-4 text-lg font-bold text-[#0b3d2e]">
                {nome}
              </h4>

              <p className="mt-2 text-sm leading-6 text-[#4b2e1f]/75">
                {descricao}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}