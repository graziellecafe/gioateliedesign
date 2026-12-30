import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { ModeId } from "../data/modes";

type CSSWithVars = CSSProperties & {
  "--drift"?: string;
  "--sway"?: string;
};

type BalloonVariant =
  | "azul"
  | "rosa"
  | "amarelo"
  | "verde"
  | "dourado"
  | "terracota";

interface BalloonConfig {
  id: string;
  side: "left" | "right";
  variant: BalloonVariant;
  left?: string;
  right?: string;
  top: string;
  widthClass: string;
  duration: number;
  initialDelay: number;
  drift: number;
  hideOnMobile?: boolean;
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

const CONFETTI_BITS = [
  {
    left: "10%",
    top: "14%",
    color: "#38BDF8",
    w: 12,
    h: 5,
    dur: 5.5,
    delay: -1.2,
    sway: 14,
  },
  {
    left: "34%",
    top: "8%",
    color: "#FB7185",
    w: 9,
    h: 9,
    dur: 6.4,
    delay: -3.5,
    sway: -12,
  },
  {
    left: "52%",
    top: "18%",
    color: "#FACC15",
    w: 13,
    h: 5,
    dur: 5.9,
    delay: -2.1,
    sway: 12,
  },
  {
    left: "20%",
    top: "30%",
    color: "#4ADE80",
    w: 8,
    h: 8,
    dur: 7.1,
    delay: -4.2,
    sway: -14,
  },
  {
    left: "64%",
    top: "10%",
    color: "#F472B6",
    w: 11,
    h: 4,
    dur: 6.2,
    delay: -0.6,
    sway: 10,
  },
];

const GOLD_SPARKLES = [
  { right: "10%", top: "12%", size: 5, dur: 3.1, delay: -0.5 },
  { right: "32%", top: "24%", size: 4, dur: 2.7, delay: -1.4 },
  { right: "56%", top: "14%", size: 6, dur: 3.6, delay: -2.1 },
  { right: "76%", top: "38%", size: 5, dur: 2.9, delay: -0.9 },
  { right: "22%", top: "52%", size: 5, dur: 3.3, delay: -1.8 },
  { right: "48%", top: "64%", size: 4, dur: 2.5, delay: -0.2 },
];

const PARTICLE_INDICES = Array.from({ length: 14 }, (_, idx) => idx);

function getSideVariants(mode: ModeId): {
  left: BalloonVariant[];
  right: BalloonVariant[];
} {
  switch (mode) {
    case "infantil":
      return {
        left: ["azul", "rosa", "amarelo", "verde", "azul", "rosa"],
        right: ["amarelo", "verde", "azul", "rosa", "amarelo", "verde"],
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
        left: ["azul", "rosa", "amarelo", "verde", "azul", "rosa"],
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
    // Mantém apenas o efeito visual se o áudio for bloqueado
  }
}

interface InteractiveBalloonsProps {
  activeMode: ModeId;
}

export function InteractiveBalloons({ activeMode }: InteractiveBalloonsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<number[]>([]);
  const [poppedIds, setPoppedIds] = useState<Record<string, boolean>>({});
  const [bursts, setBursts] = useState<ActiveBurst[]>([]);

  const { leftBalloons, rightBalloons } = useMemo<{
    leftBalloons: BalloonConfig[];
    rightBalloons: BalloonConfig[];
  }>(() => {
    const { left, right } = getSideVariants(activeMode);

    // Mantidos encostados na borda esquerda para não invadir o título
    const leftList: BalloonConfig[] = [
      {
        id: "l-1",
        side: "left",
        variant: left[0],
        left: "-14%",
        top: "6%",
        widthClass:
          "w-[56px] sm:w-[82px] lg:w-[98px] xl:w-[114px] 2xl:w-[128px]",
        duration: 10.6,
        initialDelay: -2.4,
        drift: 8,
        zIndex: 4,
      },
      {
        id: "l-2",
        side: "left",
        variant: left[1],
        left: "16%",
        top: "2%",
        widthClass:
          "w-[50px] sm:w-[76px] lg:w-[92px] xl:w-[106px] 2xl:w-[118px]",
        duration: 11.4,
        initialDelay: -5.8,
        drift: -7,
        zIndex: 3,
      },
      {
        id: "l-3",
        side: "left",
        variant: left[2],
        left: "4%",
        top: "26%",
        widthClass:
          "w-[52px] sm:w-[74px] lg:w-[88px] xl:w-[102px] 2xl:w-[114px]",
        duration: 9.8,
        initialDelay: -4.1,
        drift: 9,
        zIndex: 5,
        hideOnMobile: true,
      },
      {
        id: "l-4",
        side: "left",
        variant: left[3],
        left: "-18%",
        top: "34%",
        widthClass:
          "w-[54px] sm:w-[76px] lg:w-[86px] xl:w-[98px] 2xl:w-[110px]",
        duration: 12.1,
        initialDelay: -8.2,
        drift: 7,
        zIndex: 2,
        hideOnMobile: true,
      },
      {
        id: "l-5",
        side: "left",
        variant: left[4],
        left: "22%",
        top: "22%",
        widthClass:
          "w-[50px] sm:w-[68px] lg:w-[80px] xl:w-[92px] 2xl:w-[104px]",
        duration: 11.0,
        initialDelay: -6.9,
        drift: -8,
        zIndex: 2,
        hideOnMobile: true,
      },
      {
        id: "l-6",
        side: "left",
        variant: left[5],
        left: "-4%",
        top: "48%",
        widthClass:
          "w-[52px] sm:w-[70px] lg:w-[82px] xl:w-[94px] 2xl:w-[106px]",
        duration: 10.4,
        initialDelay: -9.0,
        drift: 8,
        zIndex: 3,
        hideOnMobile: true,
      },
    ];

    const rightList: BalloonConfig[] = [
      {
        id: "r-1",
        side: "right",
        variant: right[0],
        right: "20%",
        top: "2%",
        widthClass:
          "w-[54px] sm:w-[84px] lg:w-[102px] xl:w-[118px] 2xl:w-[132px]",
        duration: 10.4,
        initialDelay: -2.0,
        drift: -9,
        zIndex: 4,
      },
      {
        id: "r-2",
        side: "right",
        variant: right[1],
        right: "-8%",
        top: "10%",
        widthClass:
          "w-[56px] sm:w-[82px] lg:w-[100px] xl:w-[114px] 2xl:w-[128px]",
        duration: 11.6,
        initialDelay: -6.1,
        drift: 8,
        zIndex: 3,
      },
      {
        id: "r-3",
        side: "right",
        variant: right[2],
        right: "6%",
        top: "26%",
        widthClass:
          "w-[54px] sm:w-[78px] lg:w-[94px] xl:w-[108px] 2xl:w-[120px]",
        duration: 10.2,
        initialDelay: -4.4,
        drift: -10,
        zIndex: 5,
        hideOnMobile: true,
      },
      {
        id: "r-4",
        side: "right",
        variant: right[3],
        right: "-10%",
        top: "36%",
        widthClass:
          "w-[54px] sm:w-[76px] lg:w-[90px] xl:w-[104px] 2xl:w-[116px]",
        duration: 12.2,
        initialDelay: -8.6,
        drift: -8,
        zIndex: 2,
        hideOnMobile: true,
      },
      {
        id: "r-5",
        side: "right",
        variant: right[4],
        right: "28%",
        top: "22%",
        widthClass:
          "w-[52px] sm:w-[70px] lg:w-[84px] xl:w-[98px] 2xl:w-[108px]",
        duration: 11.2,
        initialDelay: -1.3,
        drift: 9,
        zIndex: 2,
        hideOnMobile: true,
      },
      {
        id: "r-6",
        side: "right",
        variant: right[5],
        right: "0%",
        top: "48%",
        widthClass:
          "w-[54px] sm:w-[72px] lg:w-[86px] xl:w-[98px] 2xl:w-[110px]",
        duration: 10.9,
        initialDelay: -7.4,
        drift: -8,
        zIndex: 3,
        hideOnMobile: true,
      },
    ];

    return { leftBalloons: leftList, rightBalloons: rightList };
  }, [activeMode]);

  useEffect(() => {
    timersRef.current.forEach((timerId) => window.clearTimeout(timerId));
    timersRef.current = [];
    setPoppedIds({});
    setBursts([]);
  }, [activeMode]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((timerId) => window.clearTimeout(timerId));
      timersRef.current = [];
    };
  }, []);

  const handlePop = useCallback(
    (e: PointerEvent<HTMLButtonElement>, balloon: BalloonConfig) => {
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
        setPoppedIds((prev) => {
          const next = { ...prev };
          delete next[balloon.id];
          return next;
        });
      }, 3800);

      timersRef.current.push(removeBurstTimer, respawnTimer);
    },
    [poppedIds]
  );

  const showColorConfetti =
    activeMode === "inicio" || activeMode === "infantil";
  const showGoldSparkles = activeMode === "inicio" || activeMode === "adulto";

  const renderBalloon = (balloon: BalloonConfig) => {
    const isPopped = Boolean(poppedIds[balloon.id]);
    const positionStyle: CSSWithVars = {
      top: balloon.top,
      zIndex: balloon.zIndex,
      "--drift": `${balloon.drift}px`,
      animation: `balloonFloatRise ${balloon.duration}s ease-in-out ${balloon.initialDelay}s infinite`,
    };

    if (balloon.left !== undefined) positionStyle.left = balloon.left;
    if (balloon.right !== undefined) positionStyle.right = balloon.right;

    return (
      <div
        key={balloon.id}
        style={positionStyle}
        className={`absolute will-change-transform ${
          balloon.hideOnMobile ? "hidden sm:block" : "block"
        }`}>
        <AnimatePresence>
          {!isPopped && (
            <motion.button
              type="button"
              onPointerDown={(e) => handlePop(e, balloon)}
              title="Clique para estourar!"
              aria-label={`${BALLOON_ALT[balloon.variant]} - clique para estourar`}
              initial={{ scale: 0.3, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{
                scale: 1.42,
                opacity: 0,
                transition: { duration: 0.14, ease: "easeOut" },
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.92 }}
              className={`pointer-events-auto cursor-pointer select-none border-0 bg-transparent p-0 focus:outline-none ${balloon.widthClass}`}>
              <img
                src={BALLOON_SRC[balloon.variant]}
                alt={BALLOON_ALT[balloon.variant]}
                draggable={false}
                className="pointer-events-none block h-auto w-full drop-shadow-[0_14px_22px_rgba(0,0,0,0.22)] select-none"
              />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-[15] overflow-hidden">
      {/* Bloco de balões estreito e ancorado na borda esquerda */}
      <div className="absolute top-12 left-0 h-[130px] w-[100px] sm:top-0 sm:h-[250px] sm:w-[165px] lg:h-[320px] lg:w-[195px] xl:h-[370px] xl:w-[225px] 2xl:h-[410px] 2xl:w-[250px]">
        {showColorConfetti &&
          CONFETTI_BITS.map((bit, idx) => {
            const confettiStyle: CSSWithVars = {
              left: bit.left,
              top: bit.top,
              width: `${bit.w}px`,
              height: `${bit.h}px`,
              backgroundColor: bit.color,
              "--sway": `${bit.sway}px`,
              animation: `confettiFall ${bit.dur}s ease-in-out ${bit.delay}s infinite`,
            };

            return (
              <span
                key={`confetti-${idx}`}
                style={confettiStyle}
                className="absolute hidden rounded-full opacity-80 sm:block"
              />
            );
          })}
        {leftBalloons.map(renderBalloon)}
      </div>

      {/* Bloco de balões ancorado na borda direita */}
      <div className="absolute top-12 right-0 h-[130px] w-[105px] sm:top-0 sm:h-[250px] sm:w-[220px] lg:h-[330px] lg:w-[270px] xl:h-[390px] xl:w-[320px] 2xl:h-[430px] 2xl:w-[350px]">
        {showGoldSparkles &&
          GOLD_SPARKLES.map((spark, idx) => (
            <span
              key={`spark-${idx}`}
              style={{
                right: spark.right,
                top: spark.top,
                width: `${spark.size}px`,
                height: `${spark.size}px`,
                animation: `sparkleTwinkle ${spark.dur}s ease-in-out ${spark.delay}s infinite`,
              }}
              className="absolute hidden rounded-full bg-[#FDE68A] shadow-[0_0_10px_rgba(253,230,138,0.9)] sm:block"
            />
          ))}
        {rightBalloons.map(renderBalloon)}
      </div>

      {/* Explosões de estouro */}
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
