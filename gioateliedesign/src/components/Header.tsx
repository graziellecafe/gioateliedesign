import { useState } from "react";
import { Menu, X } from "lucide-react";
import type { ModeId } from "../data/modes";

interface HeaderProps {
  activeMode: ModeId;
  onSelectMode: (mode: ModeId) => void;
}

/** Ícone do WhatsApp estilizado em dourado escuro para o botão do cabeçalho */
function GoldWhatsAppIcon({
  className = "h-4 w-4 shrink-0",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      aria-hidden="true">
      <path
        d="M12 2.25A9.75 9.75 0 0 0 3.63 17.02L2.25 21.75l4.86-1.35A9.75 9.75 0 1 0 12 2.25Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.4 8.65c-.2-.45-.4-.46-.6-.47h-.5c-.2 0-.5.08-.76.36-.26.28-.98.96-.98 2.34s1 2.71 1.15 2.9c.14.19 1.94 3.1 4.8 4.22 2.38.94 2.86.75 3.38.7.52-.05 1.66-.68 1.9-1.33.23-.66.23-1.22.16-1.34-.07-.12-.26-.19-.54-.33-.28-.14-1.66-.82-1.92-.91-.26-.1-.45-.14-.63.14-.19.28-.73.91-.89 1.1-.16.19-.33.21-.61.07-.28-.14-1.19-.44-2.27-1.4-.84-.75-1.4-1.67-1.57-1.95-.16-.28-.02-.43.12-.57.13-.13.28-.33.42-.49.14-.16.19-.28.28-.47.1-.19.05-.35-.02-.49-.07-.14-.62-1.52-.86-2.08Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Header({ activeMode, onSelectMode }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const targetId = id === "montar-meu-kit" ? "montar-kit" : id;
    const el = document.getElementById(targetId);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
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
        label: "Infantil",
        action: () => selectMode("infantil"),
        isActive: activeMode === "infantil",
      },
      {
        label: "15 Anos",
        action: () => selectMode("15anos"),
        isActive: activeMode === "15anos",
      },
      {
        label: "Adulto",
        action: () => selectMode("adulto"),
        isActive: activeMode === "adulto",
      },
      { label: "Como Funciona", action: () => scrollTo("como-funciona") },
    ];

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-[1760px] items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
        {/* Logo Gio Ateliê Design */}
        <button
          type="button"
          onClick={() => selectMode("inicio")}
          className="group flex shrink-0 cursor-pointer items-center gap-2 transition-opacity hover:opacity-90 sm:gap-3">
          <div className="relative flex h-10 w-8 items-center justify-center rounded-t-full border-2 border-[#C89F5D] bg-gradient-to-b from-[#FFFDF7] to-[#F7ECD4] shadow-xs sm:h-12 sm:w-10 xl:h-14 xl:w-12">
            <div className="pointer-events-none absolute inset-1 rounded-t-full border border-[#DFBE77]/70" />
            <span className="font-editorial text-lg font-bold text-[#B3863F] sm:text-2xl xl:text-3xl">
              G
            </span>
          </div>

          <div className="flex flex-col items-center text-center leading-none">
            <span className="font-editorial block whitespace-nowrap text-sm font-bold tracking-[0.06em] text-[#8C6A34] sm:text-lg xl:text-xl">
              GIO ATELIÊ
            </span>
            <span className="mt-0.5 block text-[9px] font-semibold tracking-[0.34em] text-[#B89049] sm:mt-1 sm:text-[11px] xl:text-xs">
              DESIGN
            </span>
          </div>
        </button>

        {/* Navegação Desktop */}
        <nav className="hidden items-center gap-5 lg:flex xl:gap-8">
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
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => scrollTo("montar-kit")}
            className="flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#C89F5D]/80 bg-gradient-to-b from-[#F4DC9F] to-[#D9B166] px-3 py-2 text-xs font-semibold text-[#2E2414] shadow-sm transition-all hover:brightness-105 active:scale-95 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm">
            <span className="sm:hidden">Orçamento</span>
            <span className="hidden sm:inline">Fazer Orçamento</span>
            <GoldWhatsAppIcon className="h-4 w-4 shrink-0 text-[#6B4E1B] sm:h-[18px] sm:w-[18px]" />
          </button>

          {/* Menu Mobile / Tablet */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-700 transition-colors hover:bg-stone-50 sm:h-10 sm:w-10 lg:hidden">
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
