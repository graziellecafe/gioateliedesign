import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Check, ExternalLink, Gift, ShoppingBag, Sparkles } from "lucide-react";

const TEST_WHATSAPP_NUMBER = "5531994978767";
const INFINITEPAY_STORE_URL =
  "https://loja.infinitepay.io/gioatelie-design?categories=1409669-caixas";

type QuantityPreset = 30 | 40 | 50 | "custom";

interface FavorModel {
  id: string;
  title: string;
  unitPrice: number;
  image: string;
  cardBorder: string;
  cardBg: string;
  badge?: string;
}

const PRESET_KITS: {
  qty: 30 | 40 | 50;
  total: number;
  unit: number;
  tag?: string;
  breakdown: string[];
}[] = [
  {
    qty: 30,
    total: 150,
    unit: 5,
    breakdown: ["10 Pirâmide", "10 Milk", "5 Caixa Shaker", "5 Sextavada"],
  },
  {
    qty: 40,
    total: 200,
    unit: 5,
    tag: "Recomendado ⭐",
    breakdown: ["10 Pirâmide", "10 Milk", "10 Caixa Shaker", "10 Sextavada"],
  },
  {
    qty: 50,
    total: 250,
    unit: 5,
    tag: "Melhor Preço 🔥",
    breakdown: ["15 Pirâmide", "15 Milk", "10 Caixa Shaker", "10 Sextavada"],
  },
];

/**
 * Dica: salve as fotos reais das caixinhas em `public/images/`
 * e atualize os caminhos abaixo quando quiser.
 */
const FAVOR_MODELS: FavorModel[] = [
  {
    id: "shaker-luxo",
    title: "Caixa Shaker Luxo (Vitrine)",
    unitPrice: 12,
    image: "/images/caixa-shaker-luxo.png",
    cardBorder: "border-[#F3B8C8]",
    cardBg: "from-[#FFF5F8] to-[#FFFFFF]",
  },
  {
    id: "shaker-bailarina",
    title: "Caixa Pirâmide Shaker Bailarina",
    unitPrice: 14,
    image: "/images/caixa-shaker-bailarina.png",
    cardBorder: "border-[#D8BFE8]",
    cardBg: "from-[#FAF4FF] to-[#FFFFFF]",
  },
  {
    id: "simples-laco",
    title: "Caixa Personalizada Simples (Com Laço)",
    unitPrice: 6,
    image: "/images/caixa-simples-laco.png",
    cardBorder: "border-[#BFE0F7]",
    cardBg: "from-[#F2FAFF] to-[#FFFFFF]",
  },
  {
    id: "piramide-tematica",
    title: "Caixa Pirâmide Temática",
    unitPrice: 8,
    image: "/images/caixa-piramide-tematica.png",
    cardBorder: "border-[#D8E2A8]",
    cardBg: "from-[#F8FBEF] to-[#FFFFFF]",
  },
];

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
      <circle cx="16" cy="16" r="16" fill="#FFFFFF" fillOpacity="0.22" />
      <path
        d="M23.6 8.3A10.7 10.7 0 0 0 6.7 21.1L5.2 26.8l5.8-1.5a10.7 10.7 0 0 0 12.6-17ZM16 24.9a8.8 8.8 0 0 1-4.5-1.2l-.3-.2-3.4.9.9-3.3-.2-.3A8.9 8.9 0 1 1 16 24.9Zm4.9-6.6c-.3-.1-1.6-.8-1.8-.9-.3-.1-.4-.1-.6.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1a7.3 7.3 0 0 1-3.6-3.2c-.3-.5.3-.5.8-1.5.1-.2 0-.4 0-.5-.1-.1-.6-1.5-.8-2-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.7 1.2 2.9c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function FavorsSection() {
  const [selectedPreset, setSelectedPreset] = useState<QuantityPreset>(40);
  const [customQty, setCustomQty] = useState<string>("25");
  const [selectedModelId, setSelectedModelId] = useState<string>("shaker-luxo");

  const effectiveQty = useMemo(() => {
    if (selectedPreset === "custom") {
      const parsed = Number.parseInt(customQty, 10);
      return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
    }
    return selectedPreset;
  }, [selectedPreset, customQty]);

  const activePresetInfo =
    selectedPreset === "custom"
      ? null
      : (PRESET_KITS.find((p) => p.qty === selectedPreset) ?? PRESET_KITS[1]);

  const selectedModel =
    FAVOR_MODELS.find((m) => m.id === selectedModelId) ?? FAVOR_MODELS[0];

  const totalEstimate = useMemo(() => {
    if (activePresetInfo) return activePresetInfo.total;
    return effectiveQty * 5;
  }, [activePresetInfo, effectiveQty]);

  const unitEstimate = effectiveQty > 0 ? totalEstimate / effectiveQty : 5;

  const breakdownList = activePresetInfo
    ? activePresetInfo.breakdown
    : ["Pirâmide", "Milk", "Caixa Shaker", "Sextavada"];

  const handleSendWhatsApp = () => {
    const qtyLabel =
      effectiveQty > 0 ? `${effectiveQty} caixas` : "Quantidade a definir";

    const msg = [
      "Olá Giovanna! Gostaria de personalizar lembrancinhas da Gio Ateliê Design:",
      `*Quantidade*: ${qtyLabel} (estimativa ${formatBRL(totalEstimate)})`,
      `*Modelo em destaque*: ${selectedModel.title} (${formatBRL(selectedModel.unitPrice)}/un)`,
      `*Modelos do kit*: ${breakdownList.join(", ")}`,
      "",
      "Aguardo um retorno, obrigada!",
    ].join("\n");

    window.open(
      `https://wa.me/${TEST_WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="lembrancinhas"
      className="relative overflow-hidden border-t border-white/80 bg-gradient-to-br from-[#E6F4FF] via-[#F7ECFF] to-[#FFF2F6] py-14 sm:py-16 lg:py-20">
      {/* Brilhos suaves de fundo no clima dos universos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 left-8 h-60 w-60 rounded-full bg-[#BDE3FF]/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -right-12 h-64 w-64 rounded-full bg-[#F8C8DC]/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 left-1/3 h-60 w-60 rounded-full bg-[#E6D6FF]/55 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho */}
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/90 bg-white/80 px-4 py-1 text-xs font-semibold text-stone-700 shadow-xs backdrop-blur-xs">
            <Sparkles className="h-3.5 w-3.5 text-[#D97C94]" />
            Universo das Lembrancinhas Personalizadas • Novidade!
          </span>

          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl lg:text-4xl">
            <span className="bg-gradient-to-r from-[#5B6794] via-[#7A5476] to-[#B07C56] bg-clip-text text-transparent">
              Caixinhas que Encantam e Contam Histórias
            </span>{" "}
            <span aria-hidden="true">🎀</span>
          </h2>

          <p className="mx-auto mt-2.5 max-w-2xl text-sm text-stone-600 sm:text-base">
            Simule a quantidade para a sua festa, escolha os modelos e garanta
            lembrancinhas mágicas com nome e idade!
          </p>
        </div>

        {/* Bloco 1 e 2: Simulador + Prévia do Kit */}
        <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 1. QUANTOS SÃO OS CONVIDADOS? */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between rounded-3xl border border-white/90 bg-white/82 p-5 shadow-[0_18px_40px_rgba(91,103,148,0.10)] backdrop-blur-md sm:p-6 lg:col-span-6">
            <div>
              <h3 className="flex items-center gap-2 text-xs font-extrabold tracking-wider text-stone-800 uppercase sm:text-sm">
                <span>1. Quantos são os convidados?</span>
                <span className="text-base" aria-hidden="true">
                  🎁
                </span>
              </h3>

              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {PRESET_KITS.map((preset) => {
                  const active = selectedPreset === preset.qty;
                  return (
                    <button
                      key={preset.qty}
                      type="button"
                      onClick={() => setSelectedPreset(preset.qty)}
                      className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border px-2.5 py-3 text-center transition-all ${
                        active
                          ? "border-[#E3779E] bg-gradient-to-b from-[#F07EA6] to-[#E26D96] text-white shadow-md shadow-[#E3779E]/30"
                          : "border-stone-200/90 bg-white text-stone-800 hover:border-[#E3779E]/60 hover:bg-[#FFF8FB]"
                      }`}>
                      <span className="text-xl leading-none font-extrabold">
                        {preset.qty}
                      </span>
                      <span
                        className={`mt-1 text-[11px] font-semibold ${
                          active ? "text-white/95" : "text-stone-600"
                        }`}>
                        Caixas
                      </span>
                      <span
                        className={`mt-1 text-[11px] font-bold ${
                          active ? "text-white" : "text-stone-500"
                        }`}>
                        {formatBRL(preset.total)}
                      </span>
                      {preset.tag && (
                        <span
                          className={`mt-1 text-[9.5px] font-semibold ${
                            active ? "text-white/95" : "text-stone-500"
                          }`}>
                          {preset.tag}
                        </span>
                      )}
                    </button>
                  );
                })}

                {/* Outra Quantidade */}
                <div
                  onClick={() => setSelectedPreset("custom")}
                  className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border px-2.5 py-3 text-center transition-all ${
                    selectedPreset === "custom"
                      ? "border-[#7C6CE0] bg-gradient-to-b from-[#F4F1FF] to-[#FFFFFF] text-stone-900 ring-1 ring-[#7C6CE0]/40"
                      : "border-stone-200/90 bg-white text-stone-700 hover:border-[#7C6CE0]/60"
                  }`}>
                  <span className="text-[11px] leading-tight font-bold">
                    Outra Quantidade
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={500}
                    value={customQty}
                    onFocus={() => setSelectedPreset("custom")}
                    onChange={(e) => {
                      setSelectedPreset("custom");
                      setCustomQty(e.target.value);
                    }}
                    placeholder="Digite..."
                    className="mt-1.5 w-full rounded-lg border border-stone-200 bg-white px-2 py-1 text-center text-xs font-bold text-stone-800 placeholder:font-normal placeholder:text-stone-400 focus:border-[#7C6CE0] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Faixa resumo da simulação */}
            <div className="mt-5">
              <div className="rounded-2xl border border-[#F2E2B8] bg-gradient-to-r from-[#FFF9E8] via-[#FFF6FA] to-[#F3FAFF] px-4 py-3 text-center text-xs font-bold text-stone-800 shadow-xs sm:text-sm">
                {effectiveQty > 0 ? (
                  <>
                    {effectiveQty} Caixas Selecionadas •{" "}
                    {formatBRL(unitEstimate)} cada • Total{" "}
                    {formatBRL(totalEstimate)}
                  </>
                ) : (
                  "Digite a quantidade desejada acima para simular o valor"
                )}
              </div>

              <div className="mt-3.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs font-medium text-stone-600">
                {breakdownList.map((item) => (
                  <span key={item} className="inline-flex items-center gap-1">
                    <Check className="h-3.5 w-3.5 text-[#34A87E]" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* 2. VEJA COMO FICA O SEU KIT (zoom inline ao clicar, sem modal) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="flex flex-col rounded-3xl border border-white/90 bg-white/82 p-5 shadow-[0_18px_40px_rgba(91,103,148,0.10)] backdrop-blur-md sm:p-6 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-xs font-extrabold tracking-wider text-stone-800 uppercase sm:text-sm">
                <span>2. Veja como fica o seu kit</span>
                <Gift className="h-4 w-4 text-[#C89F5D]" />
              </h3>
              <span className="text-[11px] font-medium text-stone-500">
                Clique em uma caixinha para dar zoom
              </span>
            </div>

            <div className="relative mt-4 flex-1 overflow-hidden rounded-2xl border border-white bg-gradient-to-br from-[#F3FAFF] via-[#FFF6FA] to-[#FFF9EE] p-4">
              <div className="grid h-full min-h-[190px] grid-cols-2 items-center gap-3 sm:grid-cols-4">
                {FAVOR_MODELS.map((model) => {
                  const isZoomed = selectedModelId === model.id;
                  return (
                    <motion.button
                      key={`preview-${model.id}`}
                      type="button"
                      onClick={() => setSelectedModelId(model.id)}
                      layout
                      animate={{
                        scale: isZoomed ? 1.18 : 0.94,
                        opacity: isZoomed ? 1 : 0.72,
                      }}
                      whileHover={{
                        scale: isZoomed ? 1.2 : 1.02,
                        opacity: 1,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 24,
                      }}
                      className={`relative flex h-32 cursor-pointer flex-col items-center justify-center rounded-xl bg-white p-2 focus:outline-none ${
                        isZoomed
                          ? "z-20 ring-2 ring-[#E3779E] shadow-[0_12px_28px_rgba(227,119,158,0.28)]"
                          : "z-10 shadow-xs"
                      }`}>
                      <img
                        src={model.image}
                        alt={model.title}
                        className="h-full w-full object-contain"
                      />
                    </motion.button>
                  );
                })}
              </div>

              <div className="pointer-events-none mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/90 bg-white/90 px-3 py-2 text-[11px] font-semibold text-stone-700 shadow-xs backdrop-blur-xs">
                <span>
                  Em destaque:{" "}
                  <strong className="text-stone-900">
                    {selectedModel.title}
                  </strong>
                </span>
                <span className="font-bold text-[#C85A82]">
                  {formatBRL(selectedModel.unitPrice)}/un
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 3. VALORES POR MODELO / MODELOS AVULSOS */}
        <div className="mt-9">
          <h3 className="flex items-center gap-2 text-xs font-extrabold tracking-wider text-stone-800 uppercase sm:text-sm">
            <span>3. Valores por modelo / Modelos avulsos</span>
            <span aria-hidden="true">💛</span>
          </h3>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FAVOR_MODELS.map((model) => {
              const isSelected = selectedModelId === model.id;
              return (
                <motion.button
                  key={model.id}
                  type="button"
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 360, damping: 22 }}
                  onClick={() => setSelectedModelId(model.id)}
                  className={`group flex cursor-pointer items-center justify-between gap-3 rounded-2xl border-2 bg-gradient-to-br p-4 text-left shadow-sm transition-shadow hover:shadow-md ${
                    model.cardBorder
                  } ${model.cardBg} ${
                    isSelected ? "ring-2 ring-[#E3779E]/45" : ""
                  }`}>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm leading-snug font-extrabold text-stone-900">
                      {model.title}
                    </h4>
                    <p className="mt-2 text-xs font-bold text-stone-700 sm:text-sm">
                      {formatBRL(model.unitPrice)}{" "}
                      <span className="font-medium text-stone-500">/un</span>
                    </p>
                  </div>

                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-white/80 p-1.5 shadow-inner">
                    <img
                      src={model.image}
                      alt={model.title}
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Barra inferior de resumo + InfinitePay + WhatsApp */}
        <div className="mt-8 flex flex-col items-stretch justify-between gap-4 rounded-2xl border border-white/95 bg-white/88 px-5 py-4 shadow-[0_12px_30px_rgba(91,103,148,0.10)] backdrop-blur-md lg:flex-row lg:items-center">
          <p className="text-xs font-medium text-stone-700 sm:text-sm">
            <strong className="font-bold text-stone-900">
              Resumo do Pedido:
            </strong>{" "}
            {effectiveQty > 0
              ? `Kit ${effectiveQty} Caixas`
              : "Kit Personalizado"}{" "}
            ({formatBRL(totalEstimate)}) • {selectedModel.title} • Personalizado
            com Nome
          </p>

          <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row sm:items-center">
            <a
              href={INFINITEPAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full border border-[#DEC7FA] bg-gradient-to-r from-[#EFE3FF] to-[#E6D4FF] px-5 py-2.5 text-xs font-bold text-[#4B316E] shadow-xs transition-all hover:brightness-95 sm:text-sm">
              <ShoppingBag className="h-4 w-4" />
              <span>Comprar na Loja InfinitePay</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-70" />
            </a>

            <button
              type="button"
              onClick={handleSendWhatsApp}
              className="flex cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#58C99A] to-[#43B386] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:brightness-105 active:scale-[0.99] sm:text-sm">
              <span>Personalizar no WhatsApp</span>
              <WhatsAppIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
