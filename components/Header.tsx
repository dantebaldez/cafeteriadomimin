"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Menu, X } from "lucide-react";

export default function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  function fecharMenu() {
    setMenuAberto(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#0b3d2e]/10 bg-[#faf9f4]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 md:px-8">
        <a
          href="#inicio"
          onClick={fecharMenu}
          className="flex items-center gap-3 text-[#0b3d2e]"
        >
          <Image
            src="/logo-cafe-do-mimin.png"
            alt="Logo do Café do Mimin"
            width={80}
            height={80}
            className="size-16 shrink-0 rounded-full border-2 border-[#d4a156] object-cover md:size-20"
            priority
          />
          <span className="text-lg font-bold md:text-xl">
            Café do Mimin
          </span>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-[#0b3d2e] md:flex">
          <a href="#cardapio" className="hover:text-[#b4532a]">
            Cardápio
          </a>
          <a href="#sobre" className="hover:text-[#b4532a]">
            Nossa história
          </a>
          <a href="#depoimentos" className="hover:text-[#b4532a]">
            Comentários
          </a>
          <a href="#pet-friendly" className="hover:text-[#b4532a]">
            Pet friendly
          </a>
          <a
            href="#visite"
            className="flex items-center gap-2 rounded-full bg-[#0b3d2e] px-5 py-3 font-semibold text-white transition hover:bg-[#14553f]"
          >
            Encontre seu Mimin <ArrowRight size={16} />
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMenuAberto(!menuAberto)}
          aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuAberto}
          aria-controls="mobile-navigation"
          className="grid size-11 place-items-center rounded-full bg-[#0b3d2e] text-white md:hidden"
        >
          {menuAberto ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className={`${menuAberto ? "block" : "hidden"} border-t border-[#0b3d2e]/10 bg-[#faf9f4] px-5 py-3 shadow-md md:hidden`}
      >
        <a
          href="#cardapio"
          onClick={fecharMenu}
          className="block py-3 font-medium text-[#0b3d2e]"
        >
          Cardápio
        </a>
        <a
          href="#sobre"
          onClick={fecharMenu}
          className="block py-3 font-medium text-[#0b3d2e]"
        >
          Nossa história
        </a>
        <a
          href="#depoimentos"
          onClick={fecharMenu}
          className="block py-3 font-medium text-[#0b3d2e]"
        >
          Comentários
        </a>
        <a
          href="#pet-friendly"
          onClick={fecharMenu}
          className="block py-3 font-medium text-[#0b3d2e]"
        >
          Pet friendly
        </a>
        <a
          href="#visite"
          onClick={fecharMenu}
          className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#0b3d2e] px-5 py-3 font-semibold text-white"
        >
          Encontre com o Mimin <ArrowRight size={16} />
        </a>
      </nav>
    </header>
  );
}