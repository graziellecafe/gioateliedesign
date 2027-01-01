import {
  ArrowRight,
  CalendarCheck,
  MessageCircle,
  Sparkles,
  Wrench,
} from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Escolha o tema ou kit",
    description:
      "Navegue pelo portfólio de projetos reais ou use o montador abaixo para selecionar painéis, trio de mesas e arcos de balões.",
    icon: Sparkles,
  },
  {
    number: "02",
    title: "Envie pelo WhatsApp",
    description:
      "Mande o resumo da sua escolha com a data e o bairro da festa. Confirmamos a disponibilidade e passamos o orçamento.",
    icon: MessageCircle,
  },
  {
    number: "03",
    title: "Montagem no local",
    description:
      "No dia do evento, levamos os painéis romanos, mesas e arcos e deixamos tudo montado e impecável antes dos convidados chegarem.",
    icon: Wrench,
  },
  {
    number: "04",
    title: "Retirada prática",
    description:
      "Após a festa, combinamos o melhor horário para desmontar e recolher as peças com tranquilidade, sem dor de cabeça para você.",
    icon: CalendarCheck,
  },
];

export function HowItWorksSection() {
  const scrollToKit = () => {
    const el = document.getElementById("montar-kit");
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  };

  return (
    <section
      id="como-funciona"
      className="w-full border-y border-[#E5C996]/40 bg-gradient-to-r from-[#E6F4FB] via-[#FCEEF3] to-[#FFF1DF] py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5C996] bg-white/85 px-3.5 py-1 text-xs font-bold text-[#8A662B] backdrop-blur-xs">
            <Sparkles className="h-3.5 w-3.5 text-[#C89F5D]" />
            PASSO A PASSO • SIMPLES E PRÁTICO
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl lg:text-4xl">
            Como <span className="text-[#C89F5D]">Funciona</span>
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-stone-600 sm:text-base">
            Do primeiro clique até a retirada das peças, cuidamos de cada
            detalhe para você aproveitar sua festa.
          </p>
        </div>

        {/* Grade de 4 passos */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <article
                key={step.number}
                className="group relative flex flex-col rounded-3xl border border-white/80 bg-white/95 p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#E5C996] hover:shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFF6E5] text-[#C89F5D] ring-1 ring-[#E5C996]/60 transition-colors group-hover:bg-[#C89F5D] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-serif text-3xl font-bold text-[#E5C996]/80">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-5 text-base font-extrabold text-stone-900">
                  {step.title}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-stone-600 sm:text-[13px]">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Chamada para ação */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={scrollToKit}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-stone-900 px-6 py-3 text-xs font-bold text-white shadow-sm transition-all hover:bg-stone-800 sm:text-sm">
            <span>Montar meu kit agora</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
