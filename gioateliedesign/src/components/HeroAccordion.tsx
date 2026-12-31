import { useEffect, useRef, useState } from "react";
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
  RotateCcw,
  Sparkles,
} from "lucide-react";
import {
  UNIVERSE_ORDER,
  UNIVERSES,
  type ModeId,
  type UniverseId,
} from "../data/modes";
import { InteractiveBalloons } from "./InteractiveBalloons";

interface HeroAccordionProps {
  activeMode: ModeId;
  onSelectMode: (mode: ModeId) => void;
  onViewProjects: () => void;
}

const EASE_PAGE_TURN = [0.22, 1, 0.32, 1] as const;

const SECTION_BG_BY_MODE: Record<ModeId, string> = {
  inicio: "bg-[#FFF9F5]",
  infantil: "bg-[#E6F4FF]",
  "15anos": "bg-[#FFF0F5]",
  adulto: "bg-[#FCECD9]",
};

const PAGE_COLOR_BY_MODE: Record<ModeId, string> = {
  inicio: "#F9EFE5",
  infantil: "#DCEFFF",
  "15anos": "#FCE8F0",
  adulto: "#F6DEC9",
};

const CURL_HIGHLIGHT_BY_MODE: Record<ModeId, string> = {
  inicio: "#FFFDF7",
  infantil: "#F5FAFF",
  "15anos": "#FFF7FA",
  adulto: "#FFF5E8",
};

interface TurnEffect {
  seq: number;
  dir: "ltr" | "rtl";
  color: string;
  curlColor: string;
}

/** Ícone oficial verde do WhatsApp (balão verde + telefone branco) */
function WhatsAppIcon({
  className = "h-4 w-4 shrink-0",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      aria-hidden="true">
      <circle cx="16" cy="16" r="16" fill="#25D366" />
      <path
        d="M23.6 8.3A10.7 10.7 0 0 0 6.7 21.1L5.2 26.8l5.8-1.5a10.7 10.7 0 0 0 12.6-17ZM16 24.9a8.8 8.8 0 0 1-4.5-1.2l-.3-.2-3.4.9.9-3.3-.2-.3A8.9 8.9 0 1 1 16 24.9Zm4.9-6.6c-.3-.1-1.6-.8-1.8-.9-.3-.1-.4-.1-.6.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1a7.3 7.3 0 0 1-3.6-3.2c-.3-.5.3-.5.8-1.5.1-.2 0-.4 0-.5-.1-.1-.6-1.5-.8-2-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.7 1.2 2.9c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3Z"
        fill="#FFFFFF"
      />
    </svg>
  );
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
                whileHover={{ y: -6, scale: 1.12, color: accentColor }}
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
 * Canhão de luz físico realista + facho volumétrico girando sincronizados.
 * Nota de rotação CSS (origin-top):
 * - Ângulo NEGATIVO gira o facho para a DIREITA (↘)
 * - Ângulo POSITIVO gira o facho para a ESQUERDA (↙)
 */
function SpotlightFixture({
  positionClass,
  angles,
  duration,
  delay = 0,
  isWarmGold = false,
}: {
  positionClass: string;
  angles: [number, number, number];
  duration: number;
  delay?: number;
  isWarmGold?: boolean;
}) {
  return (
    <div className={`absolute top-0 ${positionClass}`}>
      <div className="mx-auto h-2 w-8 rounded-b-sm bg-stone-800 shadow-sm" />
      <div className="mx-auto h-2 w-1.5 bg-stone-700" />

      <motion.div
        animate={{ rotate: angles }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        }}
        className="relative origin-top will-change-transform">
        <svg
          viewBox="0 0 48 44"
          className="relative z-10 mx-auto h-9 w-10 drop-shadow-[0_6px_8px_rgba(0,0,0,0.35)] sm:h-11 sm:w-12"
          fill="none"
          aria-hidden="true">
          <path
            d="M12 4 H36 V18"
            stroke="#33302E"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 4 V18"
            stroke="#33302E"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <rect
            x="14"
            y="8"
            width="20"
            height="24"
            rx="4"
            fill="#1F1D1B"
            stroke="#4B4642"
            strokeWidth="1.5"
          />
          <path d="M13 30 L7 38 L15 35 Z" fill="#2A2724" />
          <path d="M35 30 L41 38 L33 35 Z" fill="#2A2724" />
          <ellipse
            cx="24"
            cy="32"
            rx="9"
            ry="3.8"
            fill={isWarmGold ? "#FFE8A3" : "#FFFDF2"}
          />
        </svg>

        <div
          className="absolute top-6 left-1/2 z-[5] h-10 w-16 -translate-x-1/2 rounded-full blur-md"
          style={{
            background: isWarmGold
              ? "radial-gradient(circle, rgba(255,235,165,0.95) 0%, rgba(245,197,99,0) 75%)"
              : "radial-gradient(circle, rgba(255,253,242,0.95) 0%, rgba(255,244,218,0) 75%)",
          }}
        />

        <motion.div
          animate={{ opacity: [0.68, 0.94, 0.68] }}
          transition={{
            duration: duration * 0.72,
            repeat: Infinity,
            ease: "easeInOut",
            delay,
          }}
          className="absolute top-8 left-1/2 h-[72vh] w-[clamp(170px,24vw,480px)] -translate-x-1/2 sm:h-[94vh]"
          style={{
            clipPath: "polygon(43% 0%, 57% 0%, 100% 100%, 0% 100%)",
            background: isWarmGold
              ? "linear-gradient(180deg, rgba(255,235,165,0.68) 0%, rgba(255,222,135,0.34) 38%, rgba(245,197,99,0.06) 80%, transparent 100%)"
              : "linear-gradient(180deg, rgba(255,252,240,0.68) 0%, rgba(255,246,228,0.34) 38%, rgba(255,248,235,0.06) 80%, transparent 100%)",
            filter: "blur(16px)",
          }}
        />
      </motion.div>
    </div>
  );
}

/**
 * Holofotes:
 * - No modo "adulto", vêm bem das laterais esquerda (↘) e direita (↙) iluminando o palco.
 * - Nos demais modos, mantêm o posicionamento superior lateral sem cobrir o modal.
 */
function StageSpotlights({ mode = "inicio" }: { mode?: ModeId }) {
  if (mode === "adulto") {
    return (
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[12] h-full overflow-hidden">
        <SpotlightFixture
          positionClass="left-[4%] sm:left-[6%] lg:left-[5%]"
          angles={[-42, -26, -42]}
          duration={6.8}
          isWarmGold
        />

        <SpotlightFixture
          positionClass="right-[4%] sm:right-[6%] lg:right-[5%]"
          angles={[44, 28, 44]}
          duration={7.4}
          delay={0.6}
          isWarmGold
        />
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-[12] h-full overflow-hidden">
      <SpotlightFixture
        positionClass="left-[18%] sm:left-[23%] lg:left-[22%]"
        angles={[-24, -10, -24]}
        duration={6.6}
      />

      <SpotlightFixture
        positionClass="right-[18%] sm:right-[23%] lg:right-[22%]"
        angles={[26, 12, 26]}
        duration={7.2}
        delay={0.8}
        isWarmGold
      />
    </div>
  );
}

/**
 * Direção da folha para todas as combinações possíveis:
 * - "ltr" (esquerda -> direita): ao abrir Infantil, voltar do Adulto/15 Anos para Início, ou voltar para a esquerda
 * - "rtl" (direita -> esquerda): ao abrir Adulto/15 Anos a partir do Início, ou avançar para a direita
 */
function getPageDirection(prevMode: ModeId, nextMode: ModeId): "ltr" | "rtl" {
  if (nextMode === "inicio") {
    return prevMode === "adulto" ? "ltr" : "rtl";
  }
  if (prevMode === "inicio") {
    return nextMode === "infantil" ? "ltr" : "rtl";
  }
  const prevIdx = UNIVERSE_ORDER.indexOf(prevMode as UniverseId);
  const nextIdx = UNIVERSE_ORDER.indexOf(nextMode as UniverseId);
  return nextIdx > prevIdx ? "rtl" : "ltr";
}

/**
 * Folha de caderno restrita APENAS ao quadrante do HeroAccordion (absolute inset-0).
 * Ajuste o valor de `duration` abaixo para calibrar a velocidade da folheada.
 */
function NotebookPageTurnOverlay({ turn }: { turn: TurnEffect | null }) {
  if (!turn || turn.seq === 0) return null;

  const isLtr = turn.dir === "ltr";

  return (
    <AnimatePresence mode="popLayout">
      <motion.div
        key={`turn-${turn.seq}`}
        aria-hidden="true"
        initial={{
          x: isLtr ? "-112%" : "112%",
          opacity: 0.99,
        }}
        animate={{
          x: isLtr ? "116%" : "-116%",
          opacity: [0.99, 0.98, 0.85, 0],
        }}
        transition={{
          duration: 3.75,
          times: [0, 0.55, 0.88, 1],
          ease: EASE_PAGE_TURN,
        }}
        className="pointer-events-none absolute inset-0 z-30 will-change-transform">
        <div
          className="relative flex h-full w-full"
          style={{
            flexDirection: isLtr ? "row" : "row-reverse",
          }}>
          <div
            className="h-full flex-1"
            style={{
              background: isLtr
                ? `linear-gradient(90deg, ${turn.color}00 0%, ${turn.color}D6 55%, ${turn.color}FA 100%)`
                : `linear-gradient(270deg, ${turn.color}00 0%, ${turn.color}D6 55%, ${turn.color}FA 100%)`,
            }}
          />

          <svg
            viewBox="0 0 180 1000"
            preserveAspectRatio="none"
            className={`h-full w-[110px] shrink-0 sm:w-[155px] lg:w-[195px] ${
              isLtr ? "-ml-[1px]" : "-mr-[1px] -scale-x-100"
            }`}
            fill="none"
            aria-hidden="true">
            <defs>
              <linearGradient
                id={`curl-face-${turn.seq}`}
                x1="0"
                y1="0"
                x2="1"
                y2="0">
                <stop offset="0%" stopColor={turn.color} stopOpacity="0.96" />
                <stop
                  offset="38%"
                  stopColor={turn.curlColor}
                  stopOpacity="0.98"
                />
                <stop offset="72%" stopColor="#FFFFFF" stopOpacity="0.86" />
                <stop offset="100%" stopColor="#D6C9BE" stopOpacity="0.35" />
              </linearGradient>
              <linearGradient
                id={`curl-shadow-${turn.seq}`}
                x1="0"
                y1="0"
                x2="1"
                y2="0">
                <stop offset="0%" stopColor="#1E1712" stopOpacity="0.24" />
                <stop offset="55%" stopColor="#1E1712" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#1E1712" stopOpacity="0" />
              </linearGradient>
            </defs>

            <path
              d="M72 0 C138 240, 146 680, 96 1000 L180 1000 L180 0 Z"
              fill={`url(#curl-shadow-${turn.seq})`}
            />

            <path
              d="M0 0 L92 0 C142 250, 148 670, 92 1000 L0 1000 Z"
              fill={`url(#curl-face-${turn.seq})`}
            />

            <path
              d="M92 0 C142 250, 148 670, 92 1000"
              stroke="#FFFFFF"
              strokeOpacity="0.88"
              strokeWidth="4"
            />
          </svg>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

export function HeroAccordion({
  activeMode,
  onSelectMode,
  onViewProjects,
}: HeroAccordionProps) {
  const prevModeRef = useRef<ModeId>(activeMode);
  const seqRef = useRef<number>(0);
  const [turnEffect, setTurnEffect] = useState<TurnEffect | null>(null);

  const isHome = activeMode === "inicio";
  const activeIndex = isHome ? -1 : UNIVERSE_ORDER.indexOf(activeMode);

  useEffect(() => {
    const prev = prevModeRef.current;
    if (prev === activeMode) return;

    seqRef.current += 1;
    const dir = getPageDirection(prev, activeMode);
    setTurnEffect({
      seq: seqRef.current,
      dir,
      color: PAGE_COLOR_BY_MODE[activeMode],
      curlColor: CURL_HIGHLIGHT_BY_MODE[activeMode],
    });
    prevModeRef.current = activeMode;
  }, [activeMode]);

  const pageDir: "ltr" | "rtl" = turnEffect?.dir ?? "ltr";

  const mouseX = useMotionValue(600);
  const mouseY = useMotionValue(300);
  const spotlightBg = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, rgba(255, 246, 218, 0.24), transparent 72%)`;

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
      className={`relative w-full overflow-hidden border-b border-stone-200/80 transition-colors duration-1000 lg:min-h-[clamp(640px,84svh,900px)] ${SECTION_BG_BY_MODE[activeMode]}`}>
      {/* Folha curva de caderno restrita apenas a este quadrante */}
      <NotebookPageTurnOverlay turn={turnEffect} />

      {/* Holofote interativo suave no cursor (desktop) */}
      <motion.div
        style={{ background: spotlightBg }}
        className="pointer-events-none absolute inset-0 z-[14] hidden transition-opacity duration-300 lg:block"
      />

      {/* Modal Externo com 3 Pequenos Modais Internos em Rosa Suave */}
      <div className="pointer-events-none absolute inset-x-0 top-[70px] z-40 flex flex-col items-center px-3 sm:top-[76px] sm:px-4">
        <div className="pointer-events-auto flex max-w-full items-center justify-center gap-1.5 rounded-2xl border border-white/90 bg-white/88 p-1.5 shadow-[0_8px_24px_rgba(140,106,52,0.12)] backdrop-blur-md sm:gap-2 sm:p-2">
          {UNIVERSE_ORDER.map((id) => {
            const u = UNIVERSES[id];
            const isSelected = activeMode === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectMode(id)}
                className={`relative flex cursor-pointer items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-all sm:gap-1.5 sm:px-4 sm:py-2 sm:text-sm ${
                  isSelected
                    ? "border-transparent text-white"
                    : "border-[#F0C2D0] bg-[#FCEFF3]/90 text-stone-800 shadow-[0_1px_2px_rgba(217,124,148,0.12)] hover:border-[#E4A7BA] hover:bg-[#FAE2EA]"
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
        <p className="mt-2 max-w-[min(92vw,540px)] text-center text-[10.5px] leading-snug font-normal text-stone-600/90 sm:text-[11.5px]">
          Experimente e se divirta: estoure os balões do site, interaja com os
          holofotes e se divirta ao conhecer os outros universos!
        </p>
      </div>

      {/* ESTADO 1: PÁGINA INICIAL */}
      {isHome ? (
        <motion.div
          key="home-stage"
          initial={{
            opacity: 0.25,
            x: pageDir === "ltr" ? -48 : 48,
          }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.25, delay: 0.22, ease: EASE_PAGE_TURN }}
          className="relative flex w-full flex-col lg:min-h-[clamp(640px,84svh,900px)]">
          <div className="absolute inset-0 z-0 grid grid-cols-3">
            {UNIVERSE_ORDER.map((id, idx) => (
              <motion.div
                key={id}
                initial={{ opacity: 0.4, scaleY: 0.98 }}
                animate={{ opacity: 1, scaleY: 1 }}
                transition={{
                  duration: 0.95,
                  delay: 0.14 + idx * 0.08,
                  ease: EASE_PAGE_TURN,
                }}
                onClick={() => onSelectMode(id)}
                className={`${UNIVERSES[id].stripBg} origin-top cursor-pointer transition-opacity hover:brightness-95`}
              />
            ))}
          </div>

          <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-white/70 via-white/55 to-white/10 lg:hidden" />

          <StageSpotlights mode="inicio" />
          <InteractiveBalloons activeMode={activeMode} />

          <div className="pointer-events-none relative z-20 flex flex-1 flex-col justify-between gap-6 pt-44 pb-6 sm:pt-48 lg:flex-row lg:items-center lg:pt-40 lg:pb-8">
            <motion.div
              initial={{ opacity: 0, x: pageDir === "ltr" ? -40 : 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.15, delay: 0.34, ease: EASE_PAGE_TURN }}
              className="flex w-full flex-col items-center justify-center px-5 text-center sm:px-10 lg:w-[46%] lg:items-start lg:pr-2 lg:pl-[clamp(4rem,6.2vw,8.25rem)] lg:text-left">
              <h1 className="pointer-events-auto text-[clamp(1.75rem,2.75vw,3.55rem)] leading-[1.09] font-extrabold tracking-tight text-stone-900">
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

              <p className="pointer-events-auto mt-3.5 w-fit max-w-full rounded-full border border-stone-500/25 bg-transparent px-3.5 py-1 text-[10.5px] font-medium text-stone-700 sm:mt-4 sm:text-[11.5px] xl:text-[12.5px]">
                Do infantil aos 15 anos, da festa a comemoração, mude o clima do
                site em um clique
              </p>

              <p className="pointer-events-auto mt-3 max-w-[clamp(22rem,35vw,41rem)] text-xs leading-relaxed text-stone-700 sm:mt-3.5 sm:text-sm xl:text-[15.5px]">
                Aluguel de painéis romanos vazados, trio de mesas de ferro,
                arcos de balões e kits completos com montagem ao vivo no local.
              </p>

              <div className="pointer-events-auto mt-5 flex w-full max-w-sm flex-col items-stretch gap-2.5 sm:mt-6 sm:w-auto sm:max-w-none sm:flex-row sm:flex-nowrap sm:items-center sm:gap-2.5">
                <button
                  type="button"
                  onClick={onViewProjects}
                  className="flex cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#C89F5D] bg-gradient-to-b from-[#F4DC9F] to-[#D9B166] px-4 py-2.5 text-xs font-bold text-[#2E2414] shadow-md transition-all hover:scale-[1.02] active:scale-95 sm:text-[13px] xl:px-5 xl:py-3 xl:text-sm">
                  <span>Montar Meu Kit</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 xl:h-4 xl:w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => openWhatsApp("Gio Ateliê Design")}
                  className="flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-stone-300 bg-white/95 px-4 py-2.5 text-xs font-semibold text-stone-800 shadow-sm transition-all hover:bg-stone-50 sm:text-[13px] xl:px-5 xl:py-3 xl:text-sm">
                  <WhatsAppIcon className="h-4 w-4 shrink-0 xl:h-[18px] xl:w-[18px]" />
                  <span>Chamar no WhatsApp</span>
                </button>
              </div>

              <p className="pointer-events-auto mt-3.5 flex items-center justify-center gap-1.5 text-[11px] font-medium text-stone-600 sm:mt-4 lg:justify-start xl:text-xs">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#C89F5D]" />
                <span>
                  <strong>Holofote e balões interativos:</strong> clique nos
                  balões para estourar!
                </span>
              </p>
            </motion.div>

            <div className="pointer-events-auto relative mx-auto w-full max-w-[600px] px-2 sm:px-4 lg:absolute lg:bottom-4 lg:left-[69%] lg:mx-0 lg:w-[min(55vw,1050px)] lg:max-w-none lg:-translate-x-1/2 lg:px-0 xl:left-[68.5%] xl:w-[min(55vw,1080px)]">
              <motion.div
                initial={{
                  opacity: 0,
                  x: pageDir === "ltr" ? -40 : 40,
                  scale: 0.96,
                }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{
                  duration: 1.25,
                  delay: 0.42,
                  ease: EASE_PAGE_TURN,
                }}
                className="relative w-full">
                <div className="relative">
                  <img
                    src="/images/palco-inicio.png"
                    alt="Palco unificado Gio Ateliê Design: Infantil, 15 Anos e Adulto"
                    className="relative z-10 h-auto w-full drop-shadow-[0_24px_40px_rgba(0,0,0,0.22)] select-none"
                  />

                  <div className="absolute inset-0 z-20 grid grid-cols-3">
                    {UNIVERSE_ORDER.map((id) => {
                      const u = UNIVERSES[id];
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => onSelectMode(id)}
                          title={`Abrir ${u.label}`}
                          className="group relative flex cursor-pointer items-end justify-center pb-3 transition-all sm:pb-5">
                          <span className="translate-y-2 rounded-full bg-black/75 px-3 py-1 text-[11px] font-semibold text-white opacity-0 shadow-md backdrop-blur-sm transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
                            {u.emoji} {u.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="relative z-20 mx-auto mt-1.5 w-fit max-w-[96%] rounded-2xl border border-white/80 bg-white/92 px-3.5 py-2 text-center text-[11px] leading-snug font-medium text-stone-800 shadow-sm backdrop-blur-md sm:px-5 sm:text-xs xl:text-[13px] lg:whitespace-nowrap">
                  <strong>Montagem em tempo real:</strong> 1. Painel Romano → 2.
                  Trio de Mesas → 3. Arco de Balões → 4. Suportes
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      ) : (
        /* ABAS DESLIZANTES COM PASSAGEM DE FOLHA DE CADERNO */
        <div className="relative flex w-full lg:min-h-[clamp(640px,84svh,900px)]">
          {UNIVERSE_ORDER.map((id, idx) => {
            const u = UNIVERSES[id];
            const isSelected = activeMode === id;
            const isLeftCollapsed = idx < activeIndex;
            const isMarioStage = id === "infantil";

            if (!isSelected) {
              return (
                <motion.button
                  key={`tab-${id}`}
                  type="button"
                  onClick={() => onSelectMode(id)}
                  initial={{
                    opacity: 0.4,
                    x: isLeftCollapsed ? -24 : 24,
                  }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.95,
                    delay: 0.16,
                    ease: EASE_PAGE_TURN,
                  }}
                  className={`group relative hidden shrink-0 cursor-pointer flex-col overflow-hidden border-l border-white/75 transition-[filter] duration-200 hover:brightness-95 md:flex md:w-[58px] lg:w-[66px] xl:w-[74px] ${u.tabBg} ${u.tabText}`}>
                  <div className="relative z-10 flex flex-col items-center gap-2.5 pt-6 lg:pt-7">
                    <span className="text-xl drop-shadow-xs">{u.emoji}</span>
                    <span className="[writing-mode:vertical-rl] text-xs font-bold tracking-[0.2em]">
                      {u.shortLabel}
                    </span>
                  </div>

                  <div className="relative z-10 mt-auto mb-3 flex justify-center transition-transform duration-300 group-hover:-translate-x-0.5">
                    {isLeftCollapsed ? (
                      <ChevronRight
                        className="h-4 w-4 opacity-90"
                        strokeWidth={2.3}
                      />
                    ) : (
                      <ChevronLeft
                        className="h-4 w-4 opacity-90"
                        strokeWidth={2.3}
                      />
                    )}
                  </div>

                  <div className="relative mb-[72px] h-[52%] w-full overflow-hidden lg:mb-[80px]">
                    <img
                      src={u.tabPreviewImage}
                      alt={`Prévia do arco ${u.label}`}
                      draggable={false}
                      style={{ objectPosition: u.tabPreviewPosition }}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 select-none"
                    />
                    <div
                      className="pointer-events-none absolute inset-x-0 top-0 h-10"
                      style={{
                        background: `linear-gradient(180deg, ${u.tabFadeColor} 0%, transparent 100%)`,
                      }}
                    />
                  </div>
                </motion.button>
              );
            }

            return (
              <motion.div
                key={`expanded-${id}`}
                initial={{
                  opacity: 0.25,
                  x: pageDir === "ltr" ? -72 : 72,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  duration: 1.35,
                  delay: 0.2,
                  ease: EASE_PAGE_TURN,
                }}
                className={`relative flex min-w-0 flex-1 items-end overflow-hidden pt-48 pb-6 sm:pt-52 lg:pt-48 lg:pb-8 will-change-[transform,opacity] ${u.expandedBg}`}>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.95, delay: 0.36, ease: "easeOut" }}
                  className="pointer-events-none absolute inset-0">
                  <StageSpotlights mode={activeMode} />
                  <InteractiveBalloons activeMode={activeMode} />
                </motion.div>

                <AnimatePresence mode="sync">
                  <motion.div
                    key={u.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45 }}
                    className="pointer-events-none relative z-20 mx-auto grid w-full max-w-[min(96%,1620px)] grid-cols-1 items-center gap-6 px-5 sm:px-10 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pr-6 lg:pl-[clamp(3.75rem,5.5vw,7rem)] xl:gap-10 xl:pr-10">
                    {/* ESQUERDA */}
                    <div className="pointer-events-auto relative z-20 flex flex-col items-center text-center lg:col-span-5 lg:self-center lg:items-start lg:pb-8 lg:text-left">
                      <motion.span
                        initial={{
                          opacity: 0,
                          x: pageDir === "ltr" ? -34 : 34,
                        }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.9,
                          delay: 0.3,
                          ease: EASE_PAGE_TURN,
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white/90 px-3.5 py-1 text-[11px] font-bold tracking-wider text-stone-700 xl:text-xs">
                        <Sparkles className="h-3.5 w-3.5" />
                        {u.badge}
                      </motion.span>

                      <motion.h1
                        initial={{
                          opacity: 0,
                          x: pageDir === "ltr" ? -42 : 42,
                        }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 1.02,
                          delay: 0.38,
                          ease: EASE_PAGE_TURN,
                        }}
                        className={`mt-4 text-[clamp(1.75rem,2.8vw,3.45rem)] leading-[1.09] font-extrabold text-stone-900 ${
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
                      </motion.h1>

                      <motion.div
                        initial={{
                          opacity: 0,
                          x: pageDir === "ltr" ? -34 : 34,
                        }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.95,
                          delay: 0.46,
                          ease: EASE_PAGE_TURN,
                        }}>
                        <p className="mt-3.5 text-sm font-semibold text-stone-800 sm:text-base xl:text-lg">
                          {u.subtitle}
                        </p>

                        <p className="mt-2 max-w-lg text-xs leading-relaxed text-stone-600 sm:text-sm xl:text-[15.5px]">
                          {u.description}
                        </p>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.9,
                          delay: 0.54,
                          ease: EASE_PAGE_TURN,
                        }}
                        className="mt-6 flex w-full max-w-sm flex-col items-stretch gap-2.5 sm:w-auto sm:max-w-none sm:flex-row sm:flex-nowrap sm:items-center sm:gap-2.5">
                        <button
                          type="button"
                          onClick={onViewProjects}
                          className={`flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-2.5 text-xs font-bold shadow-md transition-all hover:scale-[1.02] sm:text-[13px] xl:px-6 xl:py-3 xl:text-sm ${u.ctaButton}`}>
                          <span>{u.ctaLabel}</span>
                          <ArrowRight className="h-4 w-4 shrink-0" />
                        </button>

                        <button
                          type="button"
                          onClick={() => openWhatsApp(u.label)}
                          className="flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-xs font-semibold text-stone-800 shadow-sm transition-all hover:bg-stone-50 sm:text-[13px] xl:px-5 xl:py-3 xl:text-sm">
                          <WhatsAppIcon className="h-4 w-4 shrink-0" />
                          <span>Chamar no WhatsApp</span>
                        </button>
                      </motion.div>

                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{
                          duration: 0.8,
                          delay: 0.62,
                          ease: EASE_PAGE_TURN,
                        }}
                        className="mt-4 flex items-center gap-1.5 text-xs text-stone-500">
                        <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#C89F5D]" />
                        <span>{u.hint}</span>
                      </motion.p>
                    </div>

                    {/* DIREITA: Palco */}
                    <motion.div
                      initial={{
                        opacity: 0,
                        x: pageDir === "ltr" ? -52 : 52,
                        scale: 0.95,
                      }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      transition={{
                        duration: 1.25,
                        delay: 0.4,
                        ease: EASE_PAGE_TURN,
                      }}
                      className="pointer-events-auto relative z-10 flex justify-center lg:col-span-7 lg:justify-end">
                      {u.stageTransparent ? (
                        <div
                          className={`relative flex w-full flex-col items-center ${
                            isMarioStage
                              ? "max-w-[720px] lg:max-w-[min(56vw,960px)]"
                              : "max-w-[660px] lg:max-w-[min(52vw,880px)]"
                          }`}>
                          <img
                            src={u.stageImage}
                            alt={u.stageTag}
                            draggable={false}
                            className={`relative z-10 h-auto w-full object-contain drop-shadow-[0_22px_36px_rgba(30,78,121,0.16)] select-none ${
                              isMarioStage
                                ? "max-h-[clamp(410px,69vh,720px)] origin-bottom scale-[1.06] lg:scale-[1.12]"
                                : "max-h-[clamp(370px,63vh,650px)]"
                            }`}
                          />

                          <div className="relative z-20 mt-1.5 text-center text-[11px] leading-snug text-stone-700 sm:text-xs xl:text-[13px] lg:whitespace-nowrap">
                            <strong className="block font-bold text-stone-900">
                              Montagem em tempo real:
                            </strong>
                            <span>
                              1. Painel Romano → 2. Trio de Mesas → 3. Arco de
                              Balões → 4. Suportes
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="w-full max-w-[580px] overflow-hidden rounded-3xl border border-white bg-white/85 p-2.5 shadow-2xl backdrop-blur-md sm:p-3 xl:p-4">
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
                      )}
                    </motion.div>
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
