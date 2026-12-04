const depoimentos = [
  {
    nome: "Camila Queiroz",
    texto:
      "O café aqui é incrível! O Mimin é um fofo, e o pai dele é muito gato. Recomendo a todos que venham conhecer o Dante, ele é muito mais bonito pessoalmente, e faz um café delicioso tambem.",
  },
  {
    nome: "Cristiano Ronaldo",
    texto:
      "Confesso que fui só para falar com o Dante e pedir algumas dicas de futebol, mas fiquei porque o café é simplesmente incrível, e o Mimin é muito fofo, e um ótimo anfitrião.",
  },
  {
    nome: "Ana Maria Braga",
    texto:
      "Hummm... mas que delícia, gente! Esse cappuccino tem sabor de receita feita com carinho! E esse pão de queijo? Crocante por fora, macio por dentro, e por menos de R$7,00! Mimin, você está de parabéns! Tá servido, Louro?",
  },
  {
    nome: "Luiza Sonza",
    texto:
      "Esse café é um HIT! Já entrou no meu TOP 1 de cafeterias favoritas. A energia, o ambiente, o atendimento... tudo entrega um verdadeiro espetáculo! Mimin, você nasceu pra ser estrela!",
  },
  {
    nome: "Roberto Carlos",
    texto:
      "São tantas emoções... e uma delas foi conhecer o Café do Mimin! Quero anunciar que o Café do Mimin será o fornecedor oficial de cafés, lanches e quitutes do meu próximo cruzeiro! Afinal, são tantas emoções... e agora também tantos sabores! Mimin, prepare o café que o Rei está chegando! Um milhão de abraços!",
  },
  {
    nome: "Chico Moedas",
    texto:
      "Hoje em dia, eu não frequento mais bares. Aqueles Caras agora têm endereço fixo: o Café do Mimin.",
  },
];

export default function TestimonialsSection() {
  return (
    <section
      id="depoimentos"
      className="bg-[#f7e6d2] px-6 py-20 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0b3d2e]">
          Um pouco de humor do Mimin
        </p>

        <h2 className="mt-4 font-serif text-4xl text-[#0b3d2e] md:text-6xl">
          O que dizem sobre o <em className="text-[#b4532a]">Mimin.</em>
        </h2>

        <p className="mt-5 max-w-3xl border-l-2 border-[#b4532a] pl-4 text-sm leading-6 text-[#4b2e1f]/80">
          Comentários de clientes e amigos que tiveram a oportunidade de conhecer o Mimin, seu papai, o Dante e o nosso cantinho. Cada depoimento é uma prova do carinho e dedicação que colocamos em cada xícara de café e em cada atendimento. Venha nos visitar e faça parte dessa experiência única!
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {depoimentos.map((depoimento) => (
            <article
              key={depoimento.nome}
              className="flex min-h-56 flex-col justify-between border border-[#0b3d2e]/10 bg-[#faf9f4] p-6"
            >
              <div>
                <span
                  aria-hidden="true"
                  className="font-serif text-5xl leading-none text-[#c5873d]"
                >
                  “
                </span>

                <p className="mt-2 text-sm leading-7 text-[#4b2e1f]/85">
                  {depoimento.texto}
                </p>
              </div>

              <h3 className="mt-8 font-serif text-lg text-[#0b3d2e]">
                {depoimento.nome}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}