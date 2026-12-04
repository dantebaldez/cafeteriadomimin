import Image from "next/image";

export default function Footer() {
  return (
    <footer className="flex flex-col gap-6 border-t border-[#0b3d2e]/10 bg-[#faf9f4] px-6 py-8 md:flex-row md:items-center md:justify-between md:px-12">
      <a href="#inicio" className="flex items-center gap-3 text-[#0b3d2e]">
        <Image
          src="/logo-cafe-do-mimin.png"
          alt="Logo do Café do Mimin"
          width={56}
          height={56}
          className="size-12 rounded-full object-cover"
        />
        <span className="font-serif text-lg">
          Café do <strong>Mimin</strong>
        </span>
      </a>

      <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#0b3d2e]">
        <a href="#cardapio" className="hover:text-[#b4532a]">
          Cardápio
        </a>
        <a href="#sobre" className="hover:text-[#b4532a]">
          Nossa história
        </a>
        <a href="#pet-friendly" className="hover:text-[#b4532a]">
          Pet friendly
        </a>
        <a href="#visite" className="hover:text-[#b4532a]">
          Como chegar
        </a>
      </nav>

      <p className="text-xs text-[#4b2e1f]/60">
        © {new Date().getFullYear()} Café do Mimin
      </p>
    </footer>
  );
}