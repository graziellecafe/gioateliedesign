import type { MouseEvent } from "react";
import {
  motion,
  AnimatePresence,
  useMotionTemplate,
  useMotionValue,
} from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { UNIVERSE_ORDER, UNIVERSES, type ModeId } from "../data/modes";
import { InteractiveBalloons } from "./InteractiveBalloons";

interface HeroAccordionProps {
  activeMode: ModeId;
  onSelectMode: (mode: ModeId) => void;
  onViewProjects: () => void;
}

function InteractiveTitle({
  text,
  accentColor,
}: {
  text: string;
  accentColor: string;
}) {
  const words = text.split(" ");

  return (
    <span className="inline">
      {words.map((word, wordIdx) => (
        <span key={`${word}-${wordIdx}`}>
          <span className="inline-block whitespace-nowrap">
            {word.split("").map((char, charIdx) => (
              <motion.span
                key={`${char}-${charIdx}`}
                whileHover={{ y: -7, scale: 1.12, color: accentColor }}
                transition={{ type: "spring", stiffness: 450, damping: 16 }}
                className="inline-block cursor-default">
                {char}
              </motion.span>
            ))}
          </span>
          {wordIdx < words.length - 1 && " "}
        </span>
      ))}
    </span>
  );
}

/**
 * Holofotes volumétricos difusos para os 3 modos (Infantil, 15 Anos, Adulto)
 */
function StageSpotlights() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[5] hidden overflow-hidden sm:block">
      {/* Holofote 1: luz clara descendo sobre o centro (Infantil / 15 Anos) */}
      <motion.div
        animate={{ opacity: [0.65, 0.9, 0.65] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-6 left-[52%] h-[96%] w-[clamp(220px,24vw,460px)] -translate-x-1/2 origin-top -rotate-[14deg]"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(255,248,232,0.22) 24%, rgba(255,252,244,0.5) 50%, rgba(255,248,232,0.22) 76%, transparent 100%)",
          maskImage:
            "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.65) 45%, rgba(0,0,0,0) 96%)",
          WebkitMaskImage:
            "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.65) 45%, rgba(0,0,0,0) 96%)",
          filter: "blur(24px)",
        }}
      />
      <div
        className="absolute -top-12 left-[52%] h-28 w-44 -translate-x-1/2 rounded-full opacity-90 blur-2xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(255,236,204,0.45) 45%, transparent 75%)",
        }}
      />

      {/* Holofote 2: luz dourada quente vindo do topo direito (Adulto) */}
      <motion.div
        animate={{ opacity: [0.6, 0.88, 0.6] }}
        transition={{
          duration: 6.2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.9,
        }}
        className="absolute -top-8 right-[8%] h-[102%] w-[clamp(240px,26vw,520px)] origin-top rotate-[18deg]"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(245,197,99,0.18) 22%, rgba(255,228,150,0.46) 50%, rgba(245,197,99,0.18) 78%, transparent 100%)",
          maskImage:
            "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.68) 42%, rgba(0,0,0,0) 94%)",
          WebkitMaskImage:
            "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.68) 42%, rgba(0,0,0,0) 94%)",
          filter: "blur(26px)",
        }}
      />
      <div
        className="absolute -top-10 right-[9%] h-28 w-44 rounded-full opacity-90 blur-2xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255,243,199,0.95) 0%, rgba(235,187,88,0.5) 45%, transparent 75%)",
        }}
      />
    </div>
  );
}

export function HeroAccordion({
  activeMode,
  onSelectMode,
  onViewProjects,
}: HeroAccordionProps) {
  const isHome = activeMode === "inicio";
  const activeIndex = isHome ? -1 : UNIVERSE_ORDER.indexOf(activeMode);

  const mouseX = useMotionValue(600);
  const mouseY = useMotionValue(300);
  const spotlightBg = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, rgba(255, 246, 218, 0.28), transparent 72%)`;

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const openWhatsApp = (modeLabel: string) => {
    const msg = encodeURIComponent(
      `Olá Gio Ateliê Design! Gostaria de um orçamento para decoração no estilo ${modeLabel}.`
    );
    window.open(`https://wa.me/5531999999999?text=${msg}`, "_blank");
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative w-full overflow-hidden border-b border-stone-200/80 lg:min-h-[clamp(640px,84svh,920px)]">
      {/* Holofote interativo do cursor (desktop) */}
      <motion.div
        style={{ background: spotlightBg }}
        className="pointer-events-none absolute inset-0 z-[12] hidden transition-opacity duration-300 lg:block"
      />

      {/* Barra Flutuante dos 3 Modos (1 única linha no mobile e no desktop) */}
      <div className="pointer-events-none absolute inset-x-0 top-3.5 z-40 flex flex-col items-center px-3 sm:top-6 sm:px-4">
        <div className="pointer-events-auto flex max-w-full items-center justify-center gap-1 rounded-2xl border border-white/80 bg-white/92 p-1 shadow-lg backdrop-blur-md sm:gap-1.5 sm:p-1.5">
          {UNIVERSE_ORDER.map((id) => {
            const u = UNIVERSES[id];
            const isSelected = activeMode === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectMode(id)}
                className={`relative flex cursor-pointer items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold transition-colors sm:gap-1.5 sm:px-4 sm:py-2 sm:text-sm ${
                  isSelected
                    ? "text-white"
                    : "text-stone-700 hover:bg-stone-100/85"
                }`}>
                {isSelected && (
                  <motion.span
                    layoutId="active-mode-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className={`absolute inset-0 rounded-xl ${u.pillActive}`}
                  />
                )}
                <span className="relative z-10">{u.emoji}</span>
                <span className="relative z-10 whitespace-nowrap">
                  {u.label}
                </span>
              </button>
            );
          })}

          {!isHome && (
            <button
              type="button"
              onClick={() => onSelectMode("inicio")}
              title="Voltar para os 3 universos"
              className="flex cursor-pointer items-center gap-1 rounded-xl border border-stone-200 bg-stone-50 px-2.5 py-1.5 text-xs font-semibold text-stone-600 transition-colors hover:bg-stone-200/70 sm:px-3 sm:py-2 sm:text-sm">
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Início</span>
            </button>
          )}
        </div>
        <p className="mt-1.5 text-[11px] font-medium text-stone-600 sm:mt-2 sm:text-xs">
          Escolha o universo da sua festa
        </p>
      </div>

      {/* ESTADO 1: PÁGINA INICIAL (3 faixas iguais: Infantil | 15 Anos | Adulto) */}
      {isHome ? (
        <div className="relative flex w-full flex-col lg:min-h-[clamp(640px,84svh,920px)]">
          {/* 3 Faixas verticais de 33.3% cada */}
          <div className="absolute inset-0 z-0 grid grid-cols-3">
            {UNIVERSE_ORDER.map((id) => (
              <motion.div
                key={id}
                layoutId={`panel-${id}`}
                onClick={() => onSelectMode(id)}
                className={`${UNIVERSES[id].stripBg} cursor-pointer transition-opacity hover:brightness-95`}
              />
            ))}
          </div>

          {/* Véu claro sutil no mobile para dar contraste limpo ao texto */}
          <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-white/75 via-white/65 to-white/15 lg:hidden" />

          {/* Holofotes cônicos suaves */}
          <StageSpotlights />

          {/* Balões interativos nos cantos superiores */}
          <InteractiveBalloons activeMode={activeMode} />

          {/* Grid fluido: 1 coluna centrada no mobile, 50% / 50% no desktop */}
          <div className="pointer-events-none relative z-20 grid flex-1 grid-cols-1 items-center gap-6 pt-28 pb-8 sm:gap-8 sm:pt-32 lg:grid-cols-2 lg:gap-0 lg:pt-28 lg:pb-10">
            {/* COLUNA ESQUERDA (Texto + Botões) */}
            <div className="flex flex-col items-center justify-center px-5 text-center sm:px-10 lg:items-start lg:pr-6 lg:pl-[clamp(2rem,5.5vw,7.5rem)] lg:text-left xl:pl-[clamp(3.5rem,6vw,9rem)]">
              <h1 className="pointer-events-auto text-[clamp(1.9rem,3.3vw,4.1rem)] leading-[1.09] font-extrabold tracking-tight text-stone-900">
                <span className="block sm:whitespace-nowrap">
                  <InteractiveTitle
                    text="Sua festa, do jeito"
                    accentColor="#C89F5D"
                  />
                </span>
                <span className="block sm:whitespace-nowrap">
                  <InteractiveTitle
                    text="que sempre sonhou."
                    accentColor="#2D9CDB"
                  />
                </span>
              </h1>

              <p className="pointer-events-auto mt-4 w-fit max-w-full rounded-full border border-stone-200/90 bg-white/90 px-4 py-1.5 text-xs font-medium text-stone-700 shadow-xs backdrop-blur-sm sm:mt-5 sm:text-sm xl:text-[15px]">
                Do Infantil aos 15 anos e festas Adulto: mude o clima do site em
                um clique.
              </p>

              <p className="pointer-events-auto mt-3.5 max-w-[clamp(22rem,36vw,42rem)] text-sm leading-relaxed text-stone-700 sm:mt-4 sm:text-base xl:text-[17px]">
                Aluguel de painéis romanos vazados, trio de mesas de ferro,
                arcos de balões e kits completos com montagem ao vivo no local.
              </p>

              {/* Botões: largura total no mobile, lado a lado no sm+ */}
              <div className="pointer-events-auto mt-6 flex w-full max-w-sm flex-col items-stretch gap-2.5 sm:mt-7 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:gap-3">
                <button
                  type="button"
                  onClick={onViewProjects}
                  className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#C89F5D] bg-gradient-to-b from-[#F4DC9F] to-[#D9B166] px-5 py-3 text-sm font-bold text-[#2E2414] shadow-md transition-all hover:scale-[1.02] active:scale-95 xl:px-7 xl:py-3.5 xl:text-base">
                  <span>Montar Meu Kit</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => openWhatsApp("Gio Ateliê Design")}
                  className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white/95 px-5 py-3 text-sm font-semibold text-stone-800 shadow-sm transition-all hover:bg-stone-50 xl:px-6 xl:py-3.5 xl:text-base">
                  <MessageCircle className="h-4 w-4 text-emerald-600" />
                  <span>Chamar no WhatsApp</span>
                </button>
              </div>

              <p className="pointer-events-auto mt-4 flex items-center justify-center gap-1.5 text-[11px] font-medium text-stone-600 sm:mt-5 sm:text-xs lg:justify-start xl:text-[13px]">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#C89F5D]" />
                <span>
                  <strong>Holofote e balões interativos:</strong> passe o cursor
                  para iluminar e clique nos balões para estourar!
                </span>
              </p>
            </div>

            {/* COLUNA DIREITA (Palco Unificado dos 3 Universos) */}
            <div className="flex flex-col items-center justify-end self-end px-3 sm:px-8 lg:px-4 xl:px-6">
              <motion.div
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="pointer-events-auto relative w-full max-w-[540px] lg:max-w-[min(96%,940px)]">
                <div className="relative">
                  <img
                    src="/images/palco-inicio.png"
                    alt="Palco unificado Gio Ateliê Design: Infantil, 15 Anos e Adulto"
                    className="relative z-10 h-auto w-full drop-shadow-[0_24px_38px_rgba(0,0,0,0.24)] select-none"
                  />

                  {/* 3 Fatias clicáveis alinhadas sobre Mario World, 15 Anos e Adulto */}
                  <div className="absolute inset-0 z-20 grid grid-cols-3">
                    {UNIVERSE_ORDER.map((id) => {
                      const u = UNIVERSES[id];
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => onSelectMode(id)}
                          title={`Abrir ${u.label}`}
                          className="group relative flex cursor-pointer items-end justify-center pb-3 transition-all sm:pb-6">
                          <span className="translate-y-2 rounded-full bg-black/75 px-3 py-1 text-[11px] font-semibold text-white opacity-0 shadow-md backdrop-blur-sm transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
                            {u.emoji} {u.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Barra de montagem */}
                <div className="relative z-20 mx-auto mt-2.5 w-fit max-w-full rounded-2xl border border-white/75 bg-white/92 px-3.5 py-2 text-center text-[11px] leading-snug font-medium text-stone-800 shadow-sm backdrop-blur-md sm:px-5 sm:text-xs xl:text-[13px] lg:whitespace-nowrap">
                  <strong>Montagem em tempo real:</strong> 1. Painel Romano → 2.
                  Trio de Mesas → 3. Arco de Balões → 4. Suportes
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      ) : (
        /* ESTADOS 2 A 4: ABAS DESLIZANTES (ACCORDION DE 3 MODOS) */
        <div className="relative flex w-full lg:min-h-[clamp(640px,84svh,920px)]">
          {UNIVERSE_ORDER.map((id, idx) => {
            const u = UNIVERSES[id];
            const isSelected = activeMode === id;
            const isLeftCollapsed = idx < activeIndex;

            if (!isSelected) {
              return (
                <motion.button
                  key={id}
                  type="button"
                  layoutId={`panel-${id}`}
                  onClick={() => onSelectMode(id)}
                  transition={{ type: "spring", stiffness: 260, damping: 28 }}
                  className={`hidden cursor-pointer flex-col items-center justify-center gap-4 border-x border-black/10 px-2 pt-24 transition-all hover:brightness-95 md:flex md:w-14 lg:w-16 xl:w-[72px] ${u.tabBg} ${u.tabText}`}>
                  <span className="text-lg">{u.emoji}</span>
                  <span className="[writing-mode:vertical-rl] rotate-180 text-xs font-bold tracking-[0.2em]">
                    {u.shortLabel}
                  </span>
                  {isLeftCollapsed ? (
                    <ChevronRight className="h-4 w-4 opacity-70" />
                  ) : (
                    <ChevronLeft className="h-4 w-4 opacity-70" />
                  )}
                </motion.button>
              );
            }

            return (
              <motion.div
                key={id}
                layoutId={`panel-${id}`}
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
                className={`relative flex flex-1 items-center pt-28 pb-10 sm:pt-32 lg:pt-28 ${u.expandedBg}`}>
                <StageSpotlights />
                <InteractiveBalloons activeMode={activeMode} />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={u.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35 }}
                    className="pointer-events-none relative z-20 mx-auto grid w-full max-w-[min(94%,1520px)] grid-cols-1 items-center gap-8 px-4 sm:px-8 lg:grid-cols-12 lg:gap-12">
                    <div className="pointer-events-auto flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white/90 px-3.5 py-1 text-[11px] font-bold tracking-wider text-stone-700 xl:text-xs">
                        <Sparkles className="h-3.5 w-3.5" />
                        {u.badge}
                      </span>

                      <h1
                        className={`mt-4 text-[clamp(1.85rem,3.3vw,3.8rem)] leading-[1.1] font-extrabold text-stone-900 ${
                          u.useEditorialFont ? "font-editorial" : ""
                        }`}>
                        <span className="block">
                          <InteractiveTitle
                            text={u.titleLine1}
                            accentColor={u.accentColor}
                          />
                        </span>
                        <span className="block">
                          <InteractiveTitle
                            text={u.titleLine2}
                            accentColor={u.accentColor}
                          />
                        </span>
                      </h1>

                      <p className="mt-4 text-base font-semibold text-stone-800 xl:text-lg">
                        {u.subtitle}
                      </p>

                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-stone-600 sm:text-base xl:text-[17px]">
                        {u.description}
                      </p>

                      <div className="mt-6 flex w-full max-w-sm flex-col items-stretch gap-2.5 sm:mt-7 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:gap-3">
                        <button
                          type="button"
                          onClick={onViewProjects}
                          className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold shadow-md transition-all hover:scale-[1.02] xl:px-7 xl:py-3.5 xl:text-base ${u.ctaButton}`}>
                          <span>{u.ctaLabel}</span>
                          <ArrowRight className="h-4 w-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() => openWhatsApp(u.label)}
                          className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-800 shadow-sm transition-all hover:bg-stone-50 xl:px-6 xl:py-3.5 xl:text-base">
                          <MessageCircle className="h-4 w-4 text-emerald-600" />
                          <span>Chamar no WhatsApp</span>
                        </button>
                      </div>

                      <p className="mt-4 flex items-center gap-1.5 text-xs text-stone-500 xl:text-[13px]">
                        <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#C89F5D]" />
                        <span>{u.hint}</span>
                      </p>
                    </div>

                    <div className="pointer-events-auto lg:col-span-6">
                      <div className="overflow-hidden rounded-3xl border border-white bg-white/85 p-2.5 shadow-2xl backdrop-blur-md sm:p-3 xl:p-4">
                        <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl">
                          <img
                            src={u.stageImage}
                            alt={u.stageTag}
                            className="h-full w-full object-cover"
                          />
                        </div>

                        <div className="mt-3 rounded-xl bg-stone-100/90 px-4 py-2 text-center text-[11px] text-stone-700 sm:text-xs xl:text-[13px]">
                          <strong>Montagem em tempo real:</strong> 1. Painel
                          Romano → 2. Trio de Mesas → 3. Arco de Balões → 4.
                          Suportes
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      )}
    </section>
  );
}
