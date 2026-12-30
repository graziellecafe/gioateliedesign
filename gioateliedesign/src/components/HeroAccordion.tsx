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

/**
 * Agrupa caracteres por palavra para impedir que o ponto "." quebre sozinho.
 */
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
 * Holofotes volumétricos difusos (sem bordas duras de clip-path):
 * 1) Feixe claro vindo do topo sobre a divisa Infantil / 15 Anos / Tardezinha
 * 2) Feixe dourado quente vindo do topo direito sobre o universo 50/60/70+
 */
function StageSpotlights({ isHome = false }: { isHome?: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-[5] overflow-hidden">
      {/* Profundidade suave na faixa direita (50/60/70+) na página inicial */}
      {isHome && (
        <div
          className="absolute inset-y-0 right-0 hidden w-1/4 lg:block"
          style={{
            background:
              "radial-gradient(ellipse 90% 80% at 62% 18%, rgba(223,190,119,0.22) 0%, rgba(26,23,20,0) 68%)",
          }}
        />
      )}

      {/* Holofote 1: luz quente/branca descendo sobre a faixa 3 (Mario / 15 Anos / Tardezinha) */}
      <motion.div
        animate={{ opacity: [0.68, 0.92, 0.68] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-6 left-[52%] h-[96%] w-[clamp(220px,24vw,460px)] -translate-x-1/2 origin-top -rotate-[14deg]"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(255,248,232,0.20) 24%, rgba(255,252,244,0.48) 50%, rgba(255,248,232,0.20) 76%, transparent 100%)",
          maskImage:
            "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.65) 45%, rgba(0,0,0,0) 96%)",
          WebkitMaskImage:
            "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.65) 45%, rgba(0,0,0,0) 96%)",
          filter: "blur(24px)",
        }}
      />
      {/* Foco luminoso do teto (Holofote 1) */}
      <div
        className="absolute -top-12 left-[52%] h-28 w-44 -translate-x-1/2 rounded-full opacity-90 blur-2xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(255,236,204,0.45) 45%, transparent 75%)",
        }}
      />

      {/* Holofote 2: luz dourada volumétrica vindo do topo direito (50/60/70+) */}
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
            "linear-gradient(90deg, transparent 0%, rgba(245,197,99,0.16) 22%, rgba(255,228,150,0.44) 50%, rgba(245,197,99,0.16) 78%, transparent 100%)",
          maskImage:
            "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.68) 42%, rgba(0,0,0,0) 94%)",
          WebkitMaskImage:
            "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.68) 42%, rgba(0,0,0,0) 94%)",
          filter: "blur(26px)",
        }}
      />
      {/* Foco luminoso do teto (Holofote 2) */}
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

  // Holofote interativo suave acompanhando o cursor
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
      {/* Holofote interativo do cursor */}
      <motion.div
        style={{ background: spotlightBg }}
        className="pointer-events-none absolute inset-0 z-[12] transition-opacity duration-300"
      />

      {/* Barra Flutuante dos 4 Modos (posicionada no topo sem mt negativo) */}
      <div className="pointer-events-none absolute inset-x-0 top-4 z-40 flex flex-col items-center px-3 sm:top-6 sm:px-4">
        <div className="pointer-events-auto flex max-w-full flex-wrap items-center justify-center gap-1 rounded-2xl border border-white/75 bg-white/92 p-1 shadow-lg backdrop-blur-md sm:gap-1.5 sm:p-1.5">
          {UNIVERSE_ORDER.map((id) => {
            const u = UNIVERSES[id];
            const isSelected = activeMode === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectMode(id)}
                className={`relative flex cursor-pointer items-center gap-1 rounded-xl px-2.5 py-1.5 text-[11px] font-semibold transition-colors sm:gap-1.5 sm:px-3.5 sm:py-2 sm:text-sm ${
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
              title="Voltar para os 4 universos"
              className="flex cursor-pointer items-center gap-1 rounded-xl border border-stone-200 bg-stone-50 px-2.5 py-1.5 text-[11px] font-semibold text-stone-600 transition-colors hover:bg-stone-200/70 sm:px-3 sm:py-2 sm:text-sm">
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Início</span>
            </button>
          )}
        </div>
        <p
          className={`mt-1.5 text-[11px] font-medium sm:mt-2 sm:text-xs ${
            activeMode === "50plus" ? "text-stone-300" : "text-stone-600"
          }`}>
          Escolha o universo da sua festa
        </p>
      </div>

      {/* ESTADO 1: PÁGINA INICIAL */}
      {isHome ? (
        <div className="relative flex w-full flex-col lg:min-h-[clamp(640px,84svh,920px)]">
          {/* 4 Faixas verticais de 25% no desktop; base suave no mobile */}
          <div className="absolute inset-0 z-0 grid grid-cols-4">
            {UNIVERSE_ORDER.map((id) => (
              <motion.div
                key={id}
                layoutId={`panel-${id}`}
                onClick={() => onSelectMode(id)}
                className={`${UNIVERSES[id].stripBg} cursor-pointer transition-opacity hover:brightness-95`}
              />
            ))}
          </div>

          {/* Véu claro apenas no mobile/tablet para garantir leitura do texto */}
          <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-white/75 via-white/70 to-transparent lg:hidden" />

          {/* Holofotes cônicos suaves */}
          <StageSpotlights isHome />

          {/* Balões interativos nos cantos superiores */}
          <InteractiveBalloons activeMode={activeMode} />

          {/* Grid fluido 50% Esquerda / 50% Direita em desktop */}
          <div className="pointer-events-none relative z-20 grid flex-1 grid-cols-1 items-center gap-8 pt-36 pb-8 sm:pt-32 lg:grid-cols-2 lg:gap-0 lg:pt-28 lg:pb-10">
            {/* METADE ESQUERDA (sobre Azul + Rosa no desktop) */}
            <div className="flex flex-col justify-center px-5 sm:px-10 lg:pr-6 lg:pl-[clamp(2rem,5.5vw,7.5rem)] xl:pl-[clamp(3.5rem,6vw,9rem)]">
              <h1 className="pointer-events-auto text-[clamp(1.85rem,3.3vw,4.1rem)] leading-[1.09] font-extrabold tracking-tight text-stone-900">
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
                Do Infantil aos 15 anos, Tardezinha e 50+: mude o clima do site
                em um clique.
              </p>

              <p className="pointer-events-auto mt-4 max-w-[clamp(26rem,36vw,42rem)] text-sm leading-relaxed text-stone-700 sm:text-base xl:text-[17px]">
                Aluguel de painéis romanos vazados, trio de mesas de ferro,
                arcos de balões e kits completos com montagem ao vivo no local.
              </p>

              <div className="pointer-events-auto mt-6 flex flex-wrap items-center gap-3 sm:mt-7">
                <button
                  type="button"
                  onClick={onViewProjects}
                  className="flex cursor-pointer items-center gap-2 rounded-xl border border-[#C89F5D] bg-gradient-to-b from-[#F4DC9F] to-[#D9B166] px-5 py-2.5 text-sm font-bold text-[#2E2414] shadow-md transition-all hover:scale-[1.02] active:scale-95 xl:px-7 xl:py-3.5 xl:text-base">
                  <span>Montar Meu Kit</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => openWhatsApp("Gio Ateliê Design")}
                  className="flex cursor-pointer items-center gap-2 rounded-xl border border-stone-300 bg-white/95 px-4 py-2.5 text-sm font-semibold text-stone-800 shadow-sm transition-all hover:bg-stone-50 xl:px-6 xl:py-3.5 xl:text-base">
                  <MessageCircle className="h-4 w-4 text-emerald-600" />
                  <span>Chamar no WhatsApp</span>
                </button>
              </div>

              <p className="pointer-events-auto mt-5 flex items-center gap-2 text-xs font-medium text-stone-600 xl:text-[13px]">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#C89F5D]" />
                <span>
                  <strong>Holofote e balões interativos:</strong> passe o cursor
                  para iluminar e clique nos balões para estourar!
                </span>
              </p>
            </div>

            {/* METADE DIREITA (sobre Dourado/Pêssego + Preto 50+ no desktop) */}
            <div className="flex flex-col items-center justify-end self-end px-4 sm:px-8 lg:px-4 xl:px-6">
              <motion.div
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="pointer-events-auto relative w-full max-w-[560px] lg:max-w-[min(96%,940px)]">
                <div className="relative">
                  <img
                    src="/images/palco-inicio.png"
                    alt="Palco unificado Gio Ateliê Design: Infantil, 15 Anos, Tardezinha e 50+"
                    className="relative z-10 h-auto w-full drop-shadow-[0_26px_42px_rgba(0,0,0,0.3)] select-none"
                  />

                  {/* 4 Fatias clicáveis sobre o palco */}
                  <div className="absolute inset-0 z-20 grid grid-cols-4">
                    {UNIVERSE_ORDER.map((id) => {
                      const u = UNIVERSES[id];
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => onSelectMode(id)}
                          title={`Abrir ${u.label}`}
                          className="group relative flex cursor-pointer items-end justify-center pb-4 transition-all sm:pb-6">
                          <span className="translate-y-2 rounded-full bg-black/75 px-2.5 py-1 text-[10px] font-semibold text-white opacity-0 shadow-md backdrop-blur-sm transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 sm:px-3 sm:text-[11px]">
                            {u.emoji} {u.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Barra de montagem em uma linha no desktop */}
                <div className="relative z-20 mx-auto mt-2.5 w-fit max-w-full rounded-2xl border border-white/70 bg-white/90 px-4 py-2 text-center text-[11px] font-medium text-stone-800 shadow-sm backdrop-blur-md sm:px-5 sm:text-xs xl:text-[13px] lg:whitespace-nowrap">
                  <strong>Montagem em tempo real:</strong> 1. Painel Romano → 2.
                  Trio de Mesas → 3. Arco de Balões → 4. Suportes
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      ) : (
        /* ESTADOS 2 A 5: ABAS DESLIZANTES (ACCORDION) */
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
                className={`relative flex flex-1 items-center pt-36 pb-12 sm:pt-32 lg:pt-28 ${u.expandedBg}`}>
                <StageSpotlights />
                <InteractiveBalloons activeMode={activeMode} />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={u.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35 }}
                    className="pointer-events-none relative z-20 mx-auto grid w-full max-w-[min(94%,1520px)] grid-cols-1 items-center gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
                    <div className="pointer-events-auto lg:col-span-6">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-bold tracking-wider xl:text-xs ${
                          u.isDark
                            ? "border border-[#DFBE77]/40 bg-[#2A231B] text-[#F3D79B]"
                            : "border border-stone-200 bg-white/90 text-stone-700"
                        }`}>
                        <Sparkles className="h-3.5 w-3.5" />
                        {u.badge}
                      </span>

                      <h1
                        className={`mt-4 text-[clamp(1.85rem,3.3vw,3.8rem)] leading-[1.1] font-extrabold ${
                          u.useEditorialFont ? "font-editorial" : ""
                        } ${u.isDark ? "text-[#F3D79B]" : "text-stone-900"}`}>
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

                      <p
                        className={`mt-4 text-base font-semibold xl:text-lg ${
                          u.isDark ? "text-stone-200" : "text-stone-800"
                        }`}>
                        {u.subtitle}
                      </p>

                      <p
                        className={`mt-2 max-w-xl text-sm leading-relaxed sm:text-base xl:text-[17px] ${
                          u.isDark ? "text-stone-300" : "text-stone-600"
                        }`}>
                        {u.description}
                      </p>

                      <div className="mt-7 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={onViewProjects}
                          className={`flex cursor-pointer items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold shadow-md transition-all hover:scale-[1.02] xl:px-7 xl:py-3.5 xl:text-base ${u.ctaButton}`}>
                          <span>{u.ctaLabel}</span>
                          <ArrowRight className="h-4 w-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() => openWhatsApp(u.label)}
                          className="flex cursor-pointer items-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-800 shadow-sm transition-all hover:bg-stone-50 xl:px-6 xl:py-3.5 xl:text-base">
                          <MessageCircle className="h-4 w-4 text-emerald-600" />
                          <span>Chamar no WhatsApp</span>
                        </button>
                      </div>

                      <p
                        className={`mt-4 flex items-center gap-1.5 text-xs xl:text-[13px] ${
                          u.isDark ? "text-stone-400" : "text-stone-500"
                        }`}>
                        <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#C89F5D]" />
                        <span>{u.hint}</span>
                      </p>
                    </div>

                    <div className="pointer-events-auto lg:col-span-6">
                      <div
                        className={`overflow-hidden rounded-3xl border p-3 shadow-2xl xl:p-4 ${
                          u.isDark
                            ? "border-[#DFBE77]/30 bg-[#1E1A15]/90"
                            : "border-white bg-white/80 backdrop-blur-md"
                        }`}>
                        <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl">
                          <img
                            src={u.stageImage}
                            alt={u.stageTag}
                            className="h-full w-full object-cover"
                          />
                        </div>

                        <div
                          className={`mt-3 rounded-xl px-4 py-2 text-center text-[11px] sm:text-xs xl:text-[13px] ${
                            u.isDark
                              ? "bg-black/40 text-stone-300"
                              : "bg-stone-100/90 text-stone-700"
                          }`}>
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
