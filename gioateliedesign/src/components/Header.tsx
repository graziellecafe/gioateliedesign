import { useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import type { ModeId } from "../data/modes";

interface HeaderProps {
  activeMode: ModeId;
  onSelectMode: (mode: ModeId) => void;
}

export function Header({ activeMode, onSelectMode }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const selectMode = (mode: ModeId) => {
    setMenuOpen(false);
    onSelectMode(mode);
  };

  const navItems: { label: string; action: () => void; isActive?: boolean }[] =
    [
      {
        label: "Início",
        action: () => selectMode("inicio"),
        isActive: activeMode === "inicio",
      },
      { label: "Kits", action: () => scrollTo("projetos") },
      {
        label: "Temas Infantis",
        action: () => selectMode("crianca"),
        isActive: activeMode === "crianca",
      },
      {
        label: "15 Anos",
        action: () => selectMode("15anos"),
        isActive: activeMode === "15anos",
      },
      {
        label: "Tardezinha",
        action: () => selectMode("tardezinha"),
        isActive: activeMode === "tardezinha",
      },
      {
        label: "Festa 50+",
        action: () => selectMode("50plus"),
        isActive: activeMode === "50plus",
      },
      { label: "Como Funciona", action: () => scrollTo("como-funciona") },
    ];

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-[1760px] items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
        {/* Logo Gio Ateliê Design */}
        <button
          type="button"
          onClick={() => selectMode("inicio")}
          className="group flex shrink-0 cursor-pointer items-center gap-2.5 transition-opacity hover:opacity-90 sm:gap-3">
          <div className="relative flex h-11 w-9 items-center justify-center rounded-t-full border-2 border-[#C89F5D] bg-gradient-to-b from-[#FFFDF7] to-[#F7ECD4] shadow-xs sm:h-12 sm:w-10 xl:h-14 xl:w-12">
            <div className="pointer-events-none absolute inset-1 rounded-t-full border border-[#DFBE77]/70" />
            <span className="font-editorial text-xl font-bold text-[#B3863F] sm:text-2xl xl:text-3xl">
              G
            </span>
          </div>

          <div className="flex flex-col items-center text-center leading-none">
            <span className="font-editorial block whitespace-nowrap text-base font-bold tracking-[0.06em] text-[#8C6A34] sm:text-lg xl:text-xl">
              GIO ATELIÊ
            </span>
            <span className="mt-1 block text-[10px] font-semibold tracking-[0.34em] text-[#B89049] sm:text-[11px] xl:text-xs">
              DESIGN
            </span>
          </div>
        </button>

        {/* Navegação Desktop */}
        <nav className="hidden items-center gap-4 lg:flex xl:gap-7">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.action}
              className={`relative cursor-pointer whitespace-nowrap py-1.5 text-[13px] font-medium transition-colors xl:text-sm ${
                item.isActive
                  ? "font-semibold text-[#B3863F]"
                  : "text-stone-700 hover:text-[#B3863F]"
              }`}>
              {item.label}
              {item.isActive && (
                <span className="absolute right-0 bottom-0 left-0 h-0.5 rounded-full bg-[#C89F5D]" />
              )}
            </button>
          ))}
        </nav>

        {/* Ações direita */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => scrollTo("projetos")}
            className="flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#C89F5D]/70 bg-gradient-to-b from-[#F4DC9F] to-[#D9B166] px-3.5 py-2 text-xs font-semibold text-[#2E2414] shadow-sm transition-all hover:brightness-105 active:scale-95 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm">
            <span>Fazer Orçamento</span>
            <MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </button>

          {/* Menu Mobile / Tablet */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-700 transition-colors hover:bg-stone-50 lg:hidden">
            {menuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Gaveta Mobile / Tablet */}
      {menuOpen && (
        <nav className="border-t border-stone-200/80 bg-white/98 px-4 py-3 shadow-lg backdrop-blur-md lg:hidden">
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.action}
                className={`cursor-pointer rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                  item.isActive
                    ? "bg-[#FDF6E7] font-semibold text-[#8C6A34]"
                    : "text-stone-700 hover:bg-stone-100"
                }`}>
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
