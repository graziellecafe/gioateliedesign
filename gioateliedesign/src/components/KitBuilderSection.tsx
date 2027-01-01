import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  Check,
  Copy,
  MapPin,
  Palette,
  Sparkles,
  User,
} from "lucide-react";
import type { ModeId, UniverseId } from "../data/modes";

interface KitBuilderSectionProps {
  activeMode: ModeId;
}

const TEST_WHATSAPP_NUMBER = "5531994978767";

interface KitOption {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
  image: string;
  badge?: string;
}

const KIT_OPTIONS: KitOption[] = [
  {
    id: "decor-kit-4",
    label: "Decoração de Festa - Kit 4",
    shortLabel: "Kit 4",
    description:
      "Decoração completa com painel, trio de mesas e arco orgânico.",
    image: "/images/kit-festa-4.png",
    badge: "Completo",
  },
  {
    id: "decor-kit-3",
    label: "Decoração de Festa - Kit 3",
    shortLabel: "Kit 3",
    description: "Kit intermediário com painel temático, mesas e suportes.",
    image: "/images/kit-festa-3.png",
  },
  {
    id: "decor-kit-2",
    label: "Decoração de Festa - Kit 2",
    shortLabel: "Kit 2",
    description: "Kit compacto elegante para comemorações em casa ou salão.",
    image: "/images/kit-festa-2.png",
  },
  {
    id: "decor-kit-1",
    label: "Decoração de Festa - Kit 1",
    shortLabel: "Kit 1",
    description: "Kit essencial com estrutura principal e base de doces.",
    image: "/images/kit-festa-1.png",
  },
  {
    id: "painel-ferro-3x2-dourado",
    label: "Painel de Ferro (3x2m) - Dourado",
    shortLabel: "Ferro 3x2m",
    description: "Estrutura dourada 3x2m ideal para fundos amplos e balões.",
    image: "/images/painel-ferro-3x2-dourado.png",
  },
  {
    id: "painel-romano-branco",
    label: "Painel Romano (vazado branco)",
    shortLabel: "Romano",
    description: "Painel romano vazado branco clássico para todos os temas.",
    image: "/images/painel-romano-branco.png",
    badge: "Destaque",
  },
  {
    id: "trio-mesas-ferro",
    label: "Trio Mesas de Ferro",
    shortLabel: "Trio Mesas",
    description: "Conjunto com 3 mesas geométricas em ferro para bolo e doces.",
    image: "/images/trio-mesas-ferro.png",
  },
  {
    id: "painel-ferro-3x3",
    label: "Painel de Ferro (3x3m)",
    shortLabel: "Ferro 3x3m",
    description: "Estrutura reforçada 3x3m para montagens maiores.",
    image: "/images/painel-ferro-3x3.png",
  },
];

const UNIVERSE_OPTIONS: {
  id: UniverseId;
  label: string;
  emoji: string;
  activeClass: string;
  placeholder: string;
}[] = [
  {
    id: "infantil",
    label: "Infantil",
    emoji: "🎈",
    activeClass:
      "border-[#2D9CDB] bg-gradient-to-r from-[#2D9CDB] to-[#56CCF2] text-white shadow-sm",
    placeholder: "Tipo de festa: ex. aniversário de 5 anos, mesversário...",
  },
  {
    id: "15anos",
    label: "15 anos",
    emoji: "👑",
    activeClass:
      "border-[#D97C94] bg-gradient-to-r from-[#D97C94] to-[#E5B887] text-white shadow-sm",
    placeholder: "Tipo de festa: ex. 15 anos tradicional, balada neon...",
  },
  {
    id: "adulto",
    label: "Adulto",
    emoji: "✨",
    activeClass:
      "border-[#C89F5D] bg-gradient-to-r from-[#D9704A] to-[#D4AF37] text-white shadow-sm",
    placeholder: "Tipo de festa: ex. festa 50+, tardezinha, happy bride...",
  },
];

const INFANTIL_THEMES = [
  { id: "mario-world", label: "Mario World", emoji: "🍄" },
  { id: "princesa", label: "Princesa", emoji: "👸" },
  { id: "frozen", label: "Frozen", emoji: "❄️" },
  { id: "patrulha-canina", label: "Patrulha Canina", emoji: "🐾" },
  { id: "super-herois", label: "Super Heróis", emoji: "🦸" },
] as const;

const ADULTO_THEMES = [
  { id: "tardezinha", label: "Tardezinha", emoji: "🌅" },
  { id: "happy-bride", label: "Happy Bride", emoji: "💍" },
  { id: "50-60-70-plus", label: "50+/60+/70+", emoji: "🥂" },
  { id: "de-repente-30", label: "De Repente 30", emoji: "🎉" },
] as const;

const FIFTEEN_COLORS = [
  { id: "rose-gold", label: "Rose Gold", dot: "bg-[#E298A8]" },
  {
    id: "perola",
    label: "Pérola",
    dot: "bg-[#F3ECE1] border border-stone-300",
  },
  { id: "champagne", label: "Champagne", dot: "bg-[#E5C99A]" },
  { id: "dourado", label: "Dourado", dot: "bg-[#D4AF37]" },
  { id: "lavanda", label: "Lavanda", dot: "bg-[#B8A0D8]" },
] as const;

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

function formatDateBr(isoDate: string): string {
  if (!isoDate) return "A definir";
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export function KitBuilderSection({ activeMode }: KitBuilderSectionProps) {
  const [selectedKits, setSelectedKits] = useState<string[]>([
    "painel-romano-branco",
  ]);
  const [previewKitId, setPreviewKitId] = useState<string>(
    "painel-romano-branco"
  );
  const [universe, setUniverse] = useState<UniverseId>(
    activeMode === "inicio" ? "infantil" : activeMode
  );
  const [partyTypeCustom, setPartyTypeCustom] = useState("");
  const [selectedTheme, setSelectedTheme] = useState<string>("mario-world");
  const [customTheme, setCustomTheme] = useState("");
  const [selectedColors, setSelectedColors] = useState<string[]>(["rose-gold"]);
  const [customColor, setCustomColor] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [clientName, setClientName] = useState("");
  const [location, setLocation] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (activeMode !== "inicio") {
      setUniverse(activeMode);
    }
  }, [activeMode]);

  useEffect(() => {
    setCustomTheme("");
    if (universe === "infantil") {
      setSelectedTheme("mario-world");
    } else if (universe === "adulto") {
      setSelectedTheme("tardezinha");
    }
  }, [universe]);

  const toggleKit = (kitId: string) => {
    setPreviewKitId(kitId);
    setSelectedKits((prev) =>
      prev.includes(kitId)
        ? prev.filter((item) => item !== kitId)
        : [...prev, kitId]
    );
  };

  const toggleFifteenColor = (colorId: string) => {
    setSelectedColors((prev) =>
      prev.includes(colorId)
        ? prev.filter((item) => item !== colorId)
        : [...prev, colorId]
    );
  };

  const previewKit =
    KIT_OPTIONS.find((k) => k.id === previewKitId) ?? KIT_OPTIONS[0];

  const currentUniverseConfig =
    UNIVERSE_OPTIONS.find((u) => u.id === universe) ?? UNIVERSE_OPTIONS[0];

  const kitsSummaryList = useMemo(() => {
    const labels = KIT_OPTIONS.filter((k) => selectedKits.includes(k.id)).map(
      (k) => k.label
    );
    return labels.length > 0 ? labels : ["Nenhum kit selecionado"];
  }, [selectedKits]);

  const themeLabel = useMemo(() => {
    if (universe === "15anos") {
      const picked = FIFTEEN_COLORS.filter((c) =>
        selectedColors.includes(c.id)
      ).map((c) => c.label);
      const custom = customColor.trim();
      const all = custom ? [...picked, custom] : picked;
      return all.length > 0 ? all.join(", ") : "Cores a definir";
    }

    if (customTheme.trim()) return customTheme.trim();

    const sourceList =
      universe === "infantil" ? INFANTIL_THEMES : ADULTO_THEMES;
    return sourceList.find((t) => t.id === selectedTheme)?.label ?? "A definir";
  }, [universe, selectedColors, customColor, customTheme, selectedTheme]);

  const nameValue = clientName.trim() || "Não informado";
  const kitValue = kitsSummaryList.join(", ");
  const universeValue = `${currentUniverseConfig.label}${
    partyTypeCustom.trim() ? ` (${partyTypeCustom.trim()})` : ""
  }`;
  const dateValue = formatDateBr(eventDate);
  const locationValue = location.trim() || "Não informado";

  // Asterisco simples (*texto*) renderiza NEGRITO no WhatsApp
  const whatsappMessage = useMemo(
    () =>
      [
        `Olá Giovanna! Aqui é a *${nameValue}*. Quero um orçamento para uma comemoração. Meus dados são:`,
        `*Tipo de Kit*: ${kitValue}`,
        `*Universo*: ${universeValue}`,
        `*Tema*: ${themeLabel}`,
        `*Data da Festa*: ${dateValue}`,
        `*Bairro/Cidade*: ${locationValue}`,
        "",
        "Aguardo um retorno, obrigada!",
      ].join("\n"),
    [nameValue, kitValue, universeValue, themeLabel, dateValue, locationValue]
  );

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!clientName.trim()) {
      setErrorMsg("Por favor, preencha o seu nome (campo obrigatório).");
      return;
    }
    setErrorMsg("");
    const encoded = encodeURIComponent(whatsappMessage);
    window.open(
      `https://wa.me/${TEST_WHATSAPP_NUMBER}?text=${encoded}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="montar-kit"
      className="relative scroll-mt-24 overflow-hidden border-t border-[#E6D5B8]/70 bg-gradient-to-b from-[#E6F4FF] via-[#FFF6F9] to-[#FDF3E7] py-14 sm:py-16 lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -left-12 h-52 w-52 rounded-full bg-[#B9E2FF]/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-14 h-56 w-56 rounded-full bg-[#FAD1DF]/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-14 left-1/3 h-52 w-52 rounded-full bg-[#F5DEB3]/60 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DFC28C] bg-white/85 px-4 py-1 text-xs font-semibold text-[#8A662B] shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-[#C89F5D]" />
            ORÇAMENTO INTERATIVO • MODO TESTE WHATSAPP
          </span>

          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl lg:text-4xl">
            A festa dos sonhos ganha vida e cor ✨
          </h2>

          <p className="mx-auto mt-2.5 max-w-2xl text-sm text-stone-600 sm:text-base">
            Escolha o tipo de kit, veja a prévia ao lado, selecione a data e
            envie seu orçamento organizado direto no WhatsApp.
          </p>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 rounded-3xl border border-[#E5C996]/85 bg-white/92 p-5 shadow-[0_20px_50px_rgba(148,116,66,0.12)] backdrop-blur-md sm:p-8">
          {/* 1. Kits + 2. Universo + 3. Tema à esquerda | Prévia visual fixa à direita */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            {/* COLUNA ESQUERDA */}
            <div className="space-y-6 lg:col-span-8">
              {/* 1. Kits */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold tracking-wide text-stone-900 uppercase">
                    1. Selecione os tipos de kit
                  </h3>
                  <span className="text-xs text-stone-500">
                    Clique para marcar e visualizar a foto ao lado
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {KIT_OPTIONS.map((kit) => {
                    const isChecked = selectedKits.includes(kit.id);
                    const isPreviewing = previewKitId === kit.id;
                    return (
                      <button
                        key={kit.id}
                        type="button"
                        onClick={() => toggleKit(kit.id)}
                        onMouseEnter={() => setPreviewKitId(kit.id)}
                        aria-pressed={isChecked}
                        className={`flex cursor-pointer items-center justify-between gap-2 rounded-2xl border px-3.5 py-3 text-left text-xs font-semibold transition-all sm:text-[13px] ${
                          isChecked
                            ? "border-[#C89F5D] bg-gradient-to-r from-[#FFF8E7] to-[#FCEFF4] text-stone-900 shadow-xs ring-1 ring-[#C89F5D]/40"
                            : isPreviewing
                              ? "border-[#D9B166]/80 bg-[#FFFDF8] text-stone-800"
                              : "border-stone-200/90 bg-white text-stone-700 hover:border-[#D9B166]/70 hover:bg-[#FFFDF8]"
                        }`}>
                        <span className="flex items-center gap-2.5">
                          <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                              isChecked
                                ? "border-[#C89F5D] bg-[#C89F5D] text-white"
                                : "border-stone-300 bg-stone-50"
                            }`}>
                            {isChecked && <Check className="h-3.5 w-3.5" />}
                          </span>
                          <span>{kit.label}</span>
                        </span>
                        {kit.badge && (
                          <span className="shrink-0 rounded-full bg-[#E6F4FF] px-2 py-0.5 text-[10px] font-bold text-[#1E4E79]">
                            {kit.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Universo e 3. Tema */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* 2. Universo */}
                <div>
                  <h3 className="text-sm font-bold tracking-wide text-stone-900 uppercase">
                    2. Universo
                  </h3>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {UNIVERSE_OPTIONS.map((u) => {
                      const active = universe === u.id;
                      return (
                        <button
                          key={u.id}
                          type="button"
                          onClick={() => setUniverse(u.id)}
                          className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                            active
                              ? u.activeClass
                              : "border-stone-200 bg-[#F9FBFF] text-stone-700 hover:border-[#C89F5D]"
                          }`}>
                          <span>{u.emoji}</span>
                          <span>{u.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <label className="mt-3.5 block">
                    <span className="sr-only">Tipo de festa</span>
                    <input
                      type="text"
                      value={partyTypeCustom}
                      onChange={(e) => setPartyTypeCustom(e.target.value)}
                      placeholder={currentUniverseConfig.placeholder}
                      className="w-full rounded-xl border border-stone-200 bg-[#FFFEFC] px-4 py-2.5 text-sm text-stone-800 placeholder:text-stone-400 focus:border-[#C89F5D] focus:ring-2 focus:ring-[#C89F5D]/20 focus:outline-none"
                    />
                  </label>
                </div>

                {/* 3. Tema / Cores */}
                <div>
                  <h3 className="text-sm font-bold tracking-wide text-stone-900 uppercase">
                    3.{" "}
                    {universe === "15anos"
                      ? "Cores da Festa (15 anos)"
                      : "Tema"}
                  </h3>

                  {universe === "15anos" ? (
                    <div className="mt-3 rounded-2xl border border-[#F0C2D0] bg-gradient-to-br from-[#FFF4F8] to-[#FFFBF2] p-4 shadow-xs">
                      <p className="flex items-center gap-1.5 text-xs font-bold text-[#7A354E] sm:text-sm">
                        <Palette className="h-4 w-4 text-[#D97C94]" />
                        <span>Escolha as cores da sua festa</span>
                      </p>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {FIFTEEN_COLORS.map((color) => {
                          const active = selectedColors.includes(color.id);
                          return (
                            <button
                              key={color.id}
                              type="button"
                              onClick={() => toggleFifteenColor(color.id)}
                              aria-pressed={active}
                              className={`flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                                active
                                  ? "border-[#D97C94] bg-white text-stone-900 ring-1 ring-[#D97C94]/40"
                                  : "border-stone-200 bg-white/80 text-stone-700 hover:border-[#D97C94]/60"
                              }`}>
                              <span
                                className={`h-3 w-3 rounded-full ${color.dot}`}
                              />
                              <span>{color.label}</span>
                            </button>
                          );
                        })}
                      </div>

                      <input
                        type="text"
                        value={customColor}
                        onChange={(e) => setCustomColor(e.target.value)}
                        placeholder="Ou escreva outras cores desejadas..."
                        className="mt-3 w-full rounded-xl border border-[#F0C2D0]/80 bg-white px-3.5 py-2 text-sm text-stone-800 placeholder:text-stone-400 focus:border-[#D97C94] focus:ring-2 focus:ring-[#D97C94]/20 focus:outline-none"
                      />
                    </div>
                  ) : (
                    <>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {(universe === "infantil"
                          ? INFANTIL_THEMES
                          : ADULTO_THEMES
                        ).map((t) => {
                          const active =
                            !customTheme.trim() && selectedTheme === t.id;
                          return (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => {
                                setCustomTheme("");
                                setSelectedTheme(t.id);
                              }}
                              className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all ${
                                active
                                  ? universe === "infantil"
                                    ? "border-[#2D9CDB] bg-[#E6F4FF] text-[#1E4E79] ring-1 ring-[#2D9CDB]/40"
                                    : "border-[#C89F5D] bg-[#FFF4E5] text-[#8A5B1F] ring-1 ring-[#C89F5D]/40"
                                  : "border-stone-200 bg-white text-stone-700 hover:border-[#D97C94]"
                              }`}>
                              <span>{t.emoji}</span>
                              <span>{t.label}</span>
                            </button>
                          );
                        })}
                      </div>

                      <label className="mt-3.5 block">
                        <span className="sr-only">
                          Outro tema personalizado
                        </span>
                        <input
                          type="text"
                          value={customTheme}
                          onChange={(e) => setCustomTheme(e.target.value)}
                          placeholder="Ou digite o tema que você quer..."
                          className="w-full rounded-xl border border-stone-200 bg-[#FFFEFC] px-4 py-2.5 text-sm text-stone-800 placeholder:text-stone-400 focus:border-[#C89F5D] focus:ring-2 focus:ring-[#C89F5D]/20 focus:outline-none"
                        />
                      </label>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* COLUNA DIREITA: Prévia do Kit Selecionado */}
            <aside className="flex flex-col rounded-2xl border border-[#E5C996]/80 bg-gradient-to-b from-[#FFFBF2] via-[#FFF7FA] to-[#F3FAFF] p-4 lg:sticky lg:top-24 lg:col-span-4">
              <p className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#8A662B] uppercase">
                <Sparkles className="h-3.5 w-3.5 text-[#C89F5D]" />
                Prévia do Kit Selecionado
              </p>

              <div className="relative mt-3 aspect-[4/3] overflow-hidden rounded-xl border border-white bg-white shadow-inner">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={previewKit.id}
                    src={previewKit.image}
                    alt={previewKit.label}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.22 }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>

              <h4 className="mt-3 text-sm font-extrabold text-stone-900">
                {previewKit.label}
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-stone-600">
                {previewKit.description}
              </p>

              <div className="mt-4">
                <p className="text-[11px] font-semibold text-stone-500">
                  Visualizar outros kits:
                </p>
                <div className="mt-2 grid grid-cols-4 gap-1.5">
                  {KIT_OPTIONS.map((kit) => {
                    const active = previewKitId === kit.id;
                    return (
                      <button
                        key={`thumb-${kit.id}`}
                        type="button"
                        onClick={() => setPreviewKitId(kit.id)}
                        title={kit.label}
                        className={`cursor-pointer overflow-hidden rounded-lg border bg-white transition-all ${
                          active
                            ? "border-[#C89F5D] ring-2 ring-[#C89F5D]/40"
                            : "border-stone-200 opacity-85 hover:opacity-100"
                        }`}>
                        <img
                          src={kit.image}
                          alt={kit.shortLabel}
                          className="h-10 w-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>
          </div>

          {/* 4. Data, 5. Nome, 6. Bairro / Cidade */}
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <label className="block">
              <span className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-stone-800 uppercase">
                <Calendar className="h-3.5 w-3.5 text-[#C89F5D]" />
                Data da Festa
              </span>
              <input
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="mt-2 w-full rounded-xl border border-stone-200 bg-[#FFFEFC] px-3.5 py-2.5 text-sm text-stone-800 focus:border-[#C89F5D] focus:ring-2 focus:ring-[#C89F5D]/20 focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-stone-800 uppercase">
                <User className="h-3.5 w-3.5 text-[#C89F5D]" />
                Seu nome *
              </span>
              <input
                type="text"
                required
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Ex.: Grazielle Café"
                className="mt-2 w-full rounded-xl border border-stone-200 bg-[#FFFEFC] px-3.5 py-2.5 text-sm text-stone-800 placeholder:text-stone-400 focus:border-[#C89F5D] focus:ring-2 focus:ring-[#C89F5D]/20 focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-stone-800 uppercase">
                <MapPin className="h-3.5 w-3.5 text-[#C89F5D]" />
                Bairro / Cidade
              </span>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Ex.: Centro / Nova Lima"
                className="mt-2 w-full rounded-xl border border-stone-200 bg-[#FFFEFC] px-3.5 py-2.5 text-sm text-stone-800 placeholder:text-stone-400 focus:border-[#C89F5D] focus:ring-2 focus:ring-[#C89F5D]/20 focus:outline-none"
              />
            </label>
          </div>

          {errorMsg && (
            <p className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-700">
              {errorMsg}
            </p>
          )}

          {/* Barra de envio limpa (sem prévia de texto do WhatsApp) */}
          <div className="mt-7 flex flex-col items-stretch justify-between gap-3 rounded-2xl border border-[#E5C996]/70 bg-gradient-to-r from-[#F3FAFF] via-[#FFF8FA] to-[#FFF6E5] p-4 sm:flex-row sm:items-center sm:px-6">
            <p className="text-xs font-medium text-stone-700 sm:text-sm">
              Pronto para enviar? O pedido será enviado formatado no WhatsApp
              para <strong>+55 31 99497-8767</strong> (teste).
            </p>

            <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={handleCopySummary}
                className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-3 text-xs font-semibold text-stone-700 transition-colors hover:bg-stone-50">
                <Copy className="h-3.5 w-3.5" />
                <span>{copied ? "Resumo copiado!" : "Copiar resumo"}</span>
              </button>

              <button
                type="submit"
                className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#C89F5D] bg-gradient-to-b from-[#F4DC9F] to-[#D9B166] px-6 py-3 text-sm font-bold text-[#2E2414] shadow-md transition-all hover:scale-[1.01] active:scale-[0.99]">
                <WhatsAppIcon className="h-4 w-4" />
                <span>Pedir Orçamento no WhatsApp</span>
              </button>
            </div>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
