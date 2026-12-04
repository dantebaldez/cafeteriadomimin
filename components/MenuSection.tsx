"use client";

import { useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

const menuItems = [
  {
    name: "Café novinho",
    category: "Café",
    description: "Feito na hora, gostoso e quentinho para você.",
    price: "R$ 7",
    image:
      "https://images.unsplash.com/photo-1530798985-ca4c54a2f42a?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Xícara de café expresso",
  },
  {
    name: "Caramelo Macchiato",
    category: "Café",
    description: "Uma pausa doce e cheia de aroma.",
    price: "R$ 12",
    image:
      "https://images.unsplash.com/photo-1779425082269-48ebb43db86a?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Café gelado com creme e caramelo",
  },
  {
    name: "Chocolate Quente",
    category: "Bebida quente",
    description: "Uma bebida cremosa para aproveitar sem pressa.",
    price: "R$ 13",
    image:
      "https://images.unsplash.com/photo-1766841683746-43bfb2cf5104?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Caneca de chocolate quente",
  },
  {
    name: "Lattes",
    category: "Café",
    description: "Consulte os sabores disponíveis.",
    price: "R$ 15",
    image:
      "https://images.unsplash.com/photo-1534687941688-651ccaafbff8?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Latte com arte na espuma",
  },
  {
    name: "Cappuccino",
    category: "Café",
    description: "Consulte os sabores disponíveis.",
    price: "R$ 10",
    image:
      "https://images.unsplash.com/photo-1577261123774-950d1eb58038?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Xícara de cappuccino",
  },
  {
    name: "Misto Quente",
    category: "Para acompanhar",
    description: "Um clássico quentinho para a sua pausa.",
    price: "R$ 13",
    image:
      "https://images.unsplash.com/photo-1737513916865-63c7fd3b67a7?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Sanduíche tostado com queijo",
  },
  {
    name: "Salgados",
    category: "Para acompanhar",
    description: "Opções em porções ou unidades individuais.",
    price: "R$ 5",
    image:
      "https://images.unsplash.com/photo-1774971343509-d575ec6bd3af?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Salgados assados em uma vitrine",
  },
  {
    name: "Água",
    category: "Por conta da casa",
    description: "À vontade, com ou sem gás.",
    price: "Grátis",
    image: "https://images.unsplash.com/photo-1548780607-46c78f38182d?q=80&w=873&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    imageAlt: "Copo de água",
  },
  {
    name: "Frappuccino",
    category: "Bebida gelada",
    description: "Consulte os sabores disponíveis.",
    price: "R$ 16",
    image:
      "https://images.unsplash.com/photo-1526909445923-d35b52b98c22?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Bebida gelada tipo frappé",
  },
  {
    name: "Chá Gelado",
    category: "Bebida gelada",
    description: "Uma opção refrescante para a sua pausa.",
    price: "R$ 10",
    image:
      "https://images.unsplash.com/photo-1758705206938-a196ac3ae3bb?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Chá gelado com limão e hortelã",
  },
];

export default function MenuSection() {
  const carouselRef = useRef<HTMLDivElement>(null);

  function moveCarousel(direction: -1 | 1) {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const card = carousel.querySelector<HTMLElement>("[data-menu-card]");
    const distance = card ? card.offsetWidth + 20 : carousel.clientWidth;

    carousel.scrollBy({
      left: direction * distance,
      behavior: "smooth",
    });
  }

  return (
    <section
      id="cardapio"
      className="bg-[#faf9f4] px-5 py-16 md:px-12 md:py-20 lg:px-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wide text-[#0b3d2e]">
              <span className="h-px w-8 bg-[#b4532a]" />
              Uma pausa bem servida
            </p>

            <h2 className="mt-4 max-w-2xl text-4xl font-bold leading-tight text-[#0b3d2e] md:text-5xl">
              Escolha seu próximo{" "}
              <span className="text-[#b4532a]">favorito.</span>
            </h2>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              aria-label="Ver itens anteriores"
              onClick={() => moveCarousel(-1)}
              className="grid size-11 place-items-center rounded-full border border-[#0b3d2e]/20 bg-white text-[#0b3d2e] transition hover:bg-[#0b3d2e] hover:text-white"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              aria-label="Ver próximos itens"
              onClick={() => moveCarousel(1)}
              className="grid size-11 place-items-center rounded-full border border-[#0b3d2e]/20 bg-white text-[#0b3d2e] transition hover:bg-[#0b3d2e] hover:text-white"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div
          ref={carouselRef}
          className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4"
          role="region"
          aria-label="Itens do cardápio"
        >
          {menuItems.map((item) => (
            <article
              key={item.name}
              data-menu-card
              className="group min-w-[82%] snap-start overflow-hidden rounded-3xl border border-[#0b3d2e]/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:min-w-[48%] lg:min-w-[calc((100%-2.5rem)/3)]"
            >
              <div
                className="relative h-56 overflow-hidden bg-[#e8d5c6]"
                role="img"
                aria-label={item.imageAlt}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url("${item.image}")` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b3d2e]/60 via-transparent to-transparent" />

                <span className="absolute left-4 top-4 rounded-full bg-[#faf9f4]/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-[#0b3d2e]">
                  {item.category}
                </span>
              </div>

              <div className="flex min-h-36 items-start justify-between gap-4 p-5">
                <div>
                  <h3 className="text-lg font-bold text-[#0b3d2e]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#4b2e1f]/75">
                    {item.description}
                  </p>
                </div>

                <span className="whitespace-nowrap rounded-full bg-[#f7e6d2] px-3 py-2 text-sm font-bold text-[#0b3d2e]">
                  {item.price}
                </span>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-3 text-center text-xs text-[#4b2e1f]/60">
          Use as setas ou deslize para ver o cardápio
          <ArrowRight className="ml-2 inline" size={14} />
        </p>
      </div>
    </section>
  );
}