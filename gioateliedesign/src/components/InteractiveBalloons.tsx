import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { ModeId } from "../data/modes";

type CSSWithVars = CSSProperties & {
  "--sway"?: string;
  "--travel"?: string;
};

type BalloonVariant =
  | "azul"
  | "rosa"
  | "amarelo"
  | "verde"
  | "dourado"
  | "terracota";

interface EdgeBalloonConfig {
  id: string;
  variant: BalloonVariant;
  leftPct: number;
  topPct: number;
  sizePct: number;
  rotateDeg: number;
  zIndex: number;
}

interface ActiveBurst {
  id: string;
  x: number;
  y: number;
  palette: string[];
}

const BALLOON_SRC: Record<BalloonVariant, string> = {
  azul: "/images/balao-azul.png",
  rosa: "/images/balao-rosa.png",
  amarelo: "/images/balao-amarelo.png",
  verde: "/images/balao-verde.png",
  dourado: "/images/balao-dourado.png",
  terracota: "/images/balao-terracota.png",
};

const BALLOON_ALT: Record<BalloonVariant, string> = {
  azul: "Balão azul interativo",
  rosa: "Balão rosa interativo",
  amarelo: "Balão amarelo interativo",
  verde: "Balão verde interativo",
  dourado: "Balão dourado interativo",
  terracota: "Balão terracota interativo",
};

const BURST_PALETTES: Record<BalloonVariant, string[]> = {
  azul: ["#38BDF8", "#0EA5E9", "#BAE6FD", "#FFFFFF", "#FDE047"],
  rosa: ["#FB7185", "#F9A8D4", "#FFE4E6", "#FFFFFF", "#FBBF24"],
  amarelo: ["#FACC15", "#FDE047", "#F59E0B", "#FFFFFF", "#38BDF8"],
  verde: ["#22C55E", "#4ADE80", "#BBF7D0", "#FFFFFF", "#FDE047"],
  dourado: ["#FDE68A", "#D4AF37", "#F59E0B", "#FFFBEB", "#C89F5D"],
  terracota: ["#D9704A", "#F59E0B", "#FDE68A", "#FFF7ED", "#B45309"],
};

const CONFETTI_COLORS = [
  "#38BDF8",
  "#FB7185",
  "#FACC15",
  "#4ADE80",
  "#F472B6",
  "#FDE047",
  "#F59E0B",
  "#FDE68A",
  "#E5B887",
  "#D9704A",
];

/* Paleta exclusiva para 15 Anos: apenas rosa e dourado */
const ROSE_GOLD_PALETTE = [
  "#E88CA5",
  "#D97C94",
  "#F4A7B9",
  "#D4AF37",
  "#E5B887",
  "#F3D27A",
  "#C89F5D",
];

const FALLING_PAPERS = Array.from({ length: 50 }, (_, idx) => {
  const isStrip = idx % 3 === 0;
  const isSquare = idx % 3 === 1;
  return {
    left: `${2 + ((idx * 1.94) % 95)}%`,
    color: CONFETTI_COLORS[idx % CONFETTI_COLORS.length],
    w: isStrip ? 14 : isSquare ? 7 : 10,
    h: isStrip ? 4 : isSquare ? 7 : 5,
    dur: 5.2 + (idx % 7) * 0.55,
    delay: -((idx * 0.43) % 7.5),
    sway: (idx % 2 === 0 ? 1 : -1) * (16 + (idx % 5) * 4),
    mobile: idx % 2 === 0,
  };
});

const DEBUTANTE_TOP_PAPERS = Array.from({ length: 36 }, (_, idx) => {
  const isStrip = idx % 3 === 0;
  const isSquare = idx % 3 === 1;
  return {
    left: `${3 + ((idx * 2.65) % 94)}%`,
    color: ROSE_GOLD_PALETTE[idx % ROSE_GOLD_PALETTE.length],
    w: isStrip ? 13 : isSquare ? 7 : 9,
    h: isStrip ? 4 : isSquare ? 7 : 5,
    dur: 5.8 + (idx % 6) * 0.55,
    delay: -((idx * 0.48) % 7.2),
    sway: (idx % 2 === 0 ? 1 : -1) * (15 + (idx % 4) * 4),
    mobile: idx % 2 === 0,
  };
});

const PARTICLE_INDICES = Array.from({ length: 14 }, (_, idx) => idx);

type SixVariants = [
  BalloonVariant,
  BalloonVariant,
  BalloonVariant,
  BalloonVariant,
  BalloonVariant,
  BalloonVariant,
];

function getBouquetVariants(mode: ModeId): {
  left: SixVariants;
  right: SixVariants;
} {
  switch (mode) {
    case "infantil":
      return {
        left: ["azul", "rosa", "rosa", "amarelo", "verde", "azul"],
        right: ["amarelo", "azul", "rosa", "verde", "amarelo", "azul"],
      };
    case "15anos":
      return {
        left: ["rosa", "dourado", "rosa", "dourado", "rosa", "dourado"],
        right: ["dourado", "rosa", "dourado", "rosa", "dourado", "rosa"],
      };
    case "adulto":
      return {
        left: [
          "terracota",
          "dourado",
          "amarelo",
          "terracota",
          "dourado",
          "terracota",
        ],
        right: [
          "dourado",
          "terracota",
          "dourado",
          "amarelo",
          "terracota",
          "dourado",
        ],
      };
    case "inicio":
    default:
      return {
        left: ["azul", "rosa", "rosa", "amarelo", "verde", "azul"],
        right: [
          "dourado",
          "terracota",
          "dourado",
          "amarelo",
          "terracota",
          "dourado",
        ],
      };
  }
}

function playPopSound() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as Window & { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const bufferSize = Math.floor(ctx.sampleRate * 0.075);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] =
        (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.018));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1150, now);
    filter.Q.setValueAtTime(0.9, now);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.24, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);

    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(85, now + 0.065);
    oscGain.gain.setValueAtTime(0.18, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);

    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.08);

    window.setTimeout(() => {
      ctx.close().catch(() => undefined);
    }, 180);
  } catch {
    // Silencioso caso o navegador bloqueie áudio
  }
}

interface InteractiveBalloonsProps {
  activeMode: ModeId;
}

export function InteractiveBalloons({ activeMode }: InteractiveBalloonsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<number[]>([]);
  const [poppedIds, setPoppedIds] = useState<Record<string, boolean>>({});
  const [respawnCount, setRespawnCount] = useState<Record<string, number>>({});
  const [bursts, setBursts] = useState<ActiveBurst[]>([]);

  const topPapers =
    activeMode === "15anos" ? DEBUTANTE_TOP_PAPERS : FALLING_PAPERS;

  const { leftBouquet, rightBouquet } = useMemo<{
    leftBouquet: EdgeBalloonConfig[];
    rightBouquet: EdgeBalloonConfig[];
  }>(() => {
    const { left, right } = getBouquetVariants(activeMode);

    const leftList: EdgeBalloonConfig[] = [
      {
        id: "l-1",
        variant: left[0],
        leftPct: 10,
        topPct: 0,
        sizePct: 52,
        rotateDeg: 4,
        zIndex: 4,
      },
      {
        id: "l-2",
        variant: left[1],
        leftPct: 34,
        topPct: 8,
        sizePct: 50,
        rotateDeg: 14,
        zIndex: 3,
      },
      {
        id: "l-3",
        variant: left[2],
        leftPct: -12,
        topPct: 10,
        sizePct: 50,
        rotateDeg: -8,
        zIndex: 3,
      },
      {
        id: "l-4",
        variant: left[3],
        leftPct: 4,
        topPct: 18,
        sizePct: 52,
        rotateDeg: 6,
        zIndex: 6,
      },
      {
        id: "l-5",
        variant: left[4],
        leftPct: 26,
        topPct: 24,
        sizePct: 50,
        rotateDeg: 16,
        zIndex: 5,
      },
      {
        id: "l-6",
        variant: left[5],
        leftPct: 8,
        topPct: 33,
        sizePct: 50,
        rotateDeg: 10,
        zIndex: 7,
      },
    ];

    const rightList: EdgeBalloonConfig[] = [
      {
        id: "r-1",
        variant: right[0],
        leftPct: 38,
        topPct: 0,
        sizePct: 52,
        rotateDeg: -4,
        zIndex: 4,
      },
      {
        id: "r-2",
        variant: right[1],
        leftPct: 16,
        topPct: 8,
        sizePct: 50,
        rotateDeg: -14,
        zIndex: 3,
      },
      {
        id: "r-3",
        variant: right[2],
        leftPct: 62,
        topPct: 10,
        sizePct: 50,
        rotateDeg: 8,
        zIndex: 3,
      },
      {
        id: "r-4",
        variant: right[3],
        leftPct: 44,
        topPct: 18,
        sizePct: 52,
        rotateDeg: -6,
        zIndex: 6,
      },
      {
        id: "r-5",
        variant: right[4],
        leftPct: 24,
        topPct: 24,
        sizePct: 50,
        rotateDeg: -16,
        zIndex: 5,
      },
      {
        id: "r-6",
        variant: right[5],
        leftPct: 42,
        topPct: 33,
        sizePct: 50,
        rotateDeg: -10,
        zIndex: 7,
      },
    ];

    return { leftBouquet: leftList, rightBouquet: rightList };
  }, [activeMode]);

  useEffect(() => {
    timersRef.current.forEach((timerId) => window.clearTimeout(timerId));
    timersRef.current = [];
    setPoppedIds({});
    setRespawnCount({});
    setBursts([]);
  }, [activeMode]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((timerId) => window.clearTimeout(timerId));
      timersRef.current = [];
    };
  }, []);

  const handlePop = useCallback(
    (e: PointerEvent<HTMLButtonElement>, balloon: EdgeBalloonConfig) => {
      e.stopPropagation();
      if (poppedIds[balloon.id]) return;

      const containerRect = containerRef.current?.getBoundingClientRect();
      if (!containerRect) return;

      const x = e.clientX - containerRect.left;
      const y = e.clientY - containerRect.top;
      const burstId = `${balloon.id}-${Date.now()}`;

      playPopSound();

      setPoppedIds((prev) => ({ ...prev, [balloon.id]: true }));
      setBursts((prev) => [
        ...prev,
        { id: burstId, x, y, palette: BURST_PALETTES[balloon.variant] },
      ]);

      const removeBurstTimer = window.setTimeout(() => {
        setBursts((prev) => prev.filter((item) => item.id !== burstId));
      }, 950);

      const respawnTimer = window.setTimeout(() => {
        setRespawnCount((prev) => ({
          ...prev,
          [balloon.id]: (prev[balloon.id] ?? 0) + 1,
        }));
        setPoppedIds((prev) => {
          const next = { ...prev };
          delete next[balloon.id];
          return next;
        });
      }, 2200);

      timersRef.current.push(removeBurstTimer, respawnTimer);
    },
    [poppedIds]
  );

  const renderBouquet = (list: EdgeBalloonConfig[], side: "left" | "right") => (
    <div
      className={`relative h-full w-full ${
        side === "left" ? "origin-bottom-left" : "origin-bottom-right"
      }`}
      style={{
        animation: `${
          side === "left" ? "bouquetSwayLeft" : "bouquetSwayRight"
        } ${side === "left" ? 5.6 : 6.1}s ease-in-out ${
          side === "left" ? "0s" : "-1.6s"
        } infinite`,
      }}>
      {list.map((balloon) => {
        const isPopped = Boolean(poppedIds[balloon.id]);
        const cycle = respawnCount[balloon.id] ?? 0;

        return (
          <div
            key={balloon.id}
            style={{
              left: `${balloon.leftPct}%`,
              top: `${balloon.topPct}%`,
              width: `${balloon.sizePct}%`,
              zIndex: balloon.zIndex,
            }}
            className="absolute">
            <AnimatePresence>
              {!isPopped && (
                <motion.button
                  key={`${balloon.id}-${cycle}`}
                  type="button"
                  onPointerDown={(e) => handlePop(e, balloon)}
                  title="Clique para estourar!"
                  aria-label={`${BALLOON_ALT[balloon.variant]} - clique para estourar`}
                  initial={
                    cycle === 0
                      ? { scale: 0.8, opacity: 0, rotate: balloon.rotateDeg }
                      : {
                          scale: 0.35,
                          opacity: 0,
                          x: side === "left" ? -20 : 20,
                          y: 18,
                          rotate: balloon.rotateDeg,
                        }
                  }
                  animate={{
                    scale: 1,
                    opacity: 1,
                    x: 0,
                    y: 0,
                    rotate: balloon.rotateDeg,
                    transition: { type: "spring", stiffness: 220, damping: 16 },
                  }}
                  exit={{
                    scale: 1.45,
                    opacity: 0,
                    transition: { duration: 0.13, ease: "easeOut" },
                  }}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.9 }}
                  className="pointer-events-auto block w-full cursor-pointer select-none border-0 bg-transparent p-0 focus:outline-none">
                  <img
                    src={BALLOON_SRC[balloon.variant]}
                    alt={BALLOON_ALT[balloon.variant]}
                    draggable={false}
                    className="pointer-events-none block h-auto w-full drop-shadow-[0_10px_16px_rgba(0,0,0,0.2)] select-none"
                  />
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-[15] overflow-hidden">
      {/* 1) Papeizinhos caindo do topo */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {topPapers.map((paper, idx) => {
          const paperStyle: CSSWithVars = {
            left: paper.left,
            top: "-12px",
            width: `${paper.w}px`,
            height: `${paper.h}px`,
            backgroundColor: paper.color,
            "--sway": `${paper.sway}px`,
            animation: `paperFall ${paper.dur}s linear ${paper.delay}s infinite`,
          };

          return (
            <span
              key={`paper-${activeMode}-${idx}`}
              style={paperStyle}
              className={`absolute rounded-[2px] shadow-xs ${
                paper.mobile ? "block" : "hidden sm:block"
              }`}
            />
          );
        })}
      </div>

      {/* 2) Estrelinha dourada com rastro saindo do lado Adulto (direita) para a esquerda */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          style={
            {
              right: "16%",
              top: "25%",
              "--travel": "-360px",
              animation: "shootingStarLeft 6.6s ease-in-out -1.2s infinite",
            } as CSSWithVars
          }
          className="absolute flex items-center">
          <svg
            viewBox="0 0 24 24"
            className="relative z-10 h-6 w-6 text-[#FFFBEB] drop-shadow-[0_0_12px_rgba(255,224,130,1)] sm:h-7 sm:w-7"
            fill="currentColor"
            aria-hidden="true"
            style={{ animation: "starPulse 1.8s ease-in-out infinite" }}>
            <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
          </svg>

          <span
            className="-ml-2 h-[3px] w-28 rounded-full sm:w-44"
            style={{
              background:
                "linear-gradient(90deg, rgba(255,250,220,0.95) 0%, rgba(255,224,130,0.55) 45%, rgba(255,224,130,0) 100%)",
              filter: "blur(1px)",
            }}
          />
        </div>

        <div
          style={
            {
              right: "10%",
              top: "39%",
              "--travel": "-440px",
              animation: "shootingStarLeft 8.2s ease-in-out -5.0s infinite",
            } as CSSWithVars
          }
          className="absolute hidden items-center sm:flex">
          <svg
            viewBox="0 0 24 24"
            className="relative z-10 h-4 w-4 text-[#FFF7D6] drop-shadow-[0_0_8px_rgba(255,224,130,0.95)]"
            fill="currentColor"
            aria-hidden="true">
            <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
          </svg>
          <span
            className="-ml-1.5 h-[2px] w-24 rounded-full"
            style={{
              background:
                "linear-gradient(90deg, rgba(255,250,220,0.85) 0%, rgba(255,224,130,0) 100%)",
            }}
          />
        </div>
      </div>

      {/* 3) Buquê unido de 6 balões surgindo da borda esquerda */}
      <div className="absolute top-12 -left-5 h-[145px] w-[106px] sm:top-2 sm:-left-5 sm:h-[235px] sm:w-[172px] lg:top-2 lg:-left-6 lg:h-[275px] lg:w-[200px] xl:h-[315px] xl:w-[228px] 2xl:h-[345px] 2xl:w-[250px]">
        {renderBouquet(leftBouquet, "left")}
      </div>

      {/* 4) Buquê unido de 6 balões surgindo da borda direita */}
      <div className="absolute top-12 -right-5 h-[145px] w-[106px] sm:top-2 sm:-right-5 sm:h-[235px] sm:w-[172px] lg:top-2 lg:-right-6 lg:h-[275px] lg:w-[200px] xl:h-[315px] xl:w-[228px] 2xl:h-[345px] 2xl:w-[250px]">
        {renderBouquet(rightBouquet, "right")}
      </div>

      {/* 5) Explosões ao clicar em qualquer balão */}
      {bursts.map((burst) => (
        <div
          key={burst.id}
          style={{ left: burst.x, top: burst.y }}
          className="pointer-events-none absolute z-30">
          <motion.span
            initial={{ scale: 0.2, opacity: 0.95 }}
            animate={{ scale: 2.3, opacity: 0 }}
            transition={{ duration: 0.36, ease: "easeOut" }}
            style={{ borderColor: burst.palette[0] }}
            className="absolute -top-8 -left-8 h-16 w-16 rounded-full border-2"
          />

          <motion.span
            initial={{ scale: 0.4, opacity: 0.9 }}
            animate={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            style={{ backgroundColor: burst.palette[0] }}
            className="absolute -top-4 -left-4 h-8 w-8 rounded-full blur-sm"
          />

          {PARTICLE_INDICES.map((idx) => {
            const angle =
              (idx / PARTICLE_INDICES.length) * Math.PI * 2 +
              (idx % 2 === 0 ? 0.12 : -0.1);
            const distance = 46 + (idx % 3) * 28;
            const targetX = Math.cos(angle) * distance;
            const targetY = Math.sin(angle) * distance + 28;
            const isStrip = idx % 3 === 0;
            const color = burst.palette[idx % burst.palette.length];

            return (
              <motion.span
                key={`${burst.id}-p-${idx}`}
                initial={{ x: 0, y: 0, scale: 1, opacity: 1, rotate: 0 }}
                animate={{
                  x: targetX,
                  y: targetY,
                  scale: 0.35,
                  opacity: 0,
                  rotate: (idx % 2 === 0 ? 1 : -1) * 190,
                }}
                transition={{
                  duration: 0.58 + (idx % 4) * 0.08,
                  ease: [0.16, 1, 0.3, 1] as const,
                }}
                style={{
                  backgroundColor: color,
                  width: isStrip ? "11px" : "7px",
                  height: isStrip ? "4px" : "7px",
                }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                  isStrip ? "rounded-xs" : "rounded-full"
                }`}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
