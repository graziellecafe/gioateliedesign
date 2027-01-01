import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import type { ModeId } from "../data/modes";

interface ProjectsSectionProps {
  activeMode: ModeId;
}

type FilterId = "inicio" | "infantil" | "15anos" | "adulto";

interface ProjectSlide {
  image: string;
  label: string;
  subtitle: string;
  badge: string;
}

interface ProjectItem {
  id: string;
  universe: "infantil" | "adulto" | "15anos";
  title: string;
  subtitle: string;
  badge: string;
  category: string;
  image: string;
  slides?: ProjectSlide[];
}

const FILTER_TABS: { id: FilterId; label: string; emoji: string }[] = [
  { id: "inicio", label: "Todos os Universos", emoji: "✨" },
  { id: "infantil", label: "Infantil", emoji: "🎈" },
  { id: "15anos", label: "15 Anos", emoji: "👑" },
  { id: "adulto", label: "Adulto", emoji: "🥂" },
];

const PROJECTS_DATA: ProjectItem[] = [
  // INFANTIL - SEREIA (CARROSSEL)
  {
    id: "sereia-galeria",
    universe: "infantil",
    title: "Sereia - 4 anos",
    subtitle:
      "Mesa temática completa com painel ilustrado, balões orgânicos, cauda metalizada e cilindros.",
    badge: "Destaque",
    category: "Infantil",
    image: "/images/festa-sereia-completa.jpg",
    slides: [
      {
        image: "/images/festa-sereia-completa.jpg",
        label: "Sereia - 4 anos",
        subtitle:
          "Mesa temática completa com painel ilustrado, balões orgânicos, cauda metalizada e cilindros.",
        badge: "Destaque",
      },
      {
        image: "/images/festa-sereia-detalhes.jpg",
        label: "Sereia - Mesas e Doces",
        subtitle:
          "Bolo em camadas decorado, docinhos temáticos, mimos de luxo e painel ilustrado.",
        badge: "Detalhes",
      },
      {
        image: "/images/festa-sereia-lembrancinhas.jpg",
        label: "Mimos de Luxo - Sereia",
        subtitle:
          "Caixinhas personalizadas com conchas cintilantes, pérolas, mini coroas e bolsinhas de concha.",
        badge: "Lembrancinhas",
      },
    ],
  },
  {
    id: "mario-world",
    universe: "infantil",
    title: "Mario World - 7 Anos",
    subtitle:
      "Estrutura com painéis arqueados, cilindros temáticos, arco orgânico e luminoso neon 7.",
    badge: "Colorido",
    category: "Infantil",
    image: "/images/festa-mario-enrico.jpg",
  },

  // ADULTO
  {
    id: "festa-50-anos",
    universe: "adulto",
    title: "Festa 50 anos",
    subtitle:
      "Painel preto, treliça dourada, balões metalizados, cilindros e luminoso neon 50.",
    badge: "Premium",
    category: "Adulto",
    image: "/images/festa-50-anos-erika.jpg",
  },
  {
    id: "bride-to-be",
    universe: "adulto",
    title: "Bride to Be",
    subtitle:
      "Painel bordô aveludado, arco romano vazado, balões orgânicos e cilindros de doces.",
    badge: "Elegante",
    category: "Adulto",
    image: "/images/bride-to-be.jpg",
  },
];

function ProjectCard({
  project,
  onConsult,
}: {
  project: ProjectItem;
  onConsult: (title: string) => void;
}) {
  const [slideIndex, setSlideIndex] = useState(0);
  const hasSlides = Boolean(project.slides && project.slides.length > 1);
  const totalSlides = project.slides?.length ?? 1;
  const activeSlide = hasSlides ? project.slides![slideIndex] : null;

  const currentImage = activeSlide ? activeSlide.image : project.image;
  const currentTitle = activeSlide ? activeSlide.label : project.title;
  const currentSubtitle = activeSlide ? activeSlide.subtitle : project.subtitle;
  const currentBadge = activeSlide ? activeSlide.badge : project.badge;

  const handlePrev = () => {
    setSlideIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-white/80 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[3/4] overflow-hidden bg-stone-100">
        <img
          src={currentImage}
          alt={currentTitle}
          className="h-full w-full object-cover transition-all duration-500 group-hover:scale-103"
          loading="lazy"
        />

        <span className="absolute top-3.5 left-3.5 rounded-full bg-white/92 px-3 py-1 text-[10px] font-extrabold tracking-wider text-stone-800 uppercase shadow-xs backdrop-blur-xs">
          ✨ {currentBadge}
        </span>

        {hasSlides && (
          <>
            {/* Contador de fotos */}
            <span className="absolute top-3.5 right-3.5 rounded-full bg-stone-900/75 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-xs">
              {slideIndex + 1} / {totalSlides}
            </span>

            {/* Setinha Esquerda (bem visível) */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Foto anterior"
              className="absolute top-1/2 left-2.5 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-[#C89F5D] bg-white text-stone-900 shadow-lg transition-all hover:scale-110 hover:bg-[#FFF8EB] active:scale-95">
              <ChevronLeft className="h-6 w-6 stroke-[2.5]" />
            </button>

            {/* Setinha Direita (bem visível) */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Próxima foto"
              className="absolute top-1/2 right-2.5 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-[#C89F5D] bg-white text-stone-900 shadow-lg transition-all hover:scale-110 hover:bg-[#FFF8EB] active:scale-95">
              <ChevronRight className="h-6 w-6 stroke-[2.5]" />
            </button>

            {/* Bolinhas indicadoras */}
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-stone-900/55 px-2.5 py-1.5 backdrop-blur-xs">
              {project.slides!.map((slide, idx) => (
                <button
                  key={slide.image}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`Ver ${slide.label}`}
                  className={`h-2 cursor-pointer rounded-full transition-all ${
                    idx === slideIndex
                      ? "w-5 bg-[#E5C996]"
                      : "w-2 bg-white/70 hover:bg-white"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <span className="text-[10px] font-bold tracking-widest text-[#C89F5D] uppercase">
          {project.category}
          {hasSlides ? " • GALERIA" : ""}
        </span>
        <h3 className="mt-1 text-lg leading-snug font-extrabold text-stone-900">
          {currentTitle}
        </h3>
        <p className="mt-1.5 flex-1 text-xs leading-relaxed text-stone-600 sm:text-[13px]">
          {currentSubtitle}
        </p>

        <button
          type="button"
          onClick={() => onConsult(currentTitle)}
          className="mt-5 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-stone-900 px-4 py-2.5 text-xs font-bold text-white transition-colors duration-200 hover:bg-stone-800 focus:outline-none">
          <span>Consultar este tema</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  );
}

export function ProjectsSection({ activeMode }: ProjectsSectionProps) {
  const [selectedFilter, setSelectedFilter] = useState<FilterId>(activeMode);

  useEffect(() => {
    setSelectedFilter(activeMode);
  }, [activeMode]);

  const filteredProjects =
    selectedFilter === "inicio"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.universe === selectedFilter);

  const openWhatsAppProject = (title: string) => {
    const msg = encodeURIComponent(
      `Olá Giovanna! Vi o projeto "${title}" no portfólio do Gio Ateliê Design e gostaria de um orçamento.`
    );
    window.open(
      `https://wa.me/5531994978767?text=${msg}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="projetos"
      className="w-full bg-gradient-to-r from-[#E6F4FB] via-[#FCEEF3] to-[#FFF1DF] py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5C996] bg-white/80 px-3.5 py-1 text-xs font-bold text-[#8A662B] backdrop-blur-xs">
            <Sparkles className="h-3.5 w-3.5 text-[#C89F5D]" />
            PORTFÓLIO POR UNIVERSO • PROJETOS REAIS
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl lg:text-4xl">
            Nossos Projetos e <span className="text-[#C89F5D]">Temas</span>
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-stone-600 sm:text-base">
            Clique em qualquer tema para pedir orçamento ou monte o seu kit logo
            abaixo.
          </p>

          {/* Tags / Botões de filtro */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            {FILTER_TABS.map((tab) => {
              const active = selectedFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedFilter(tab.id)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                    active
                      ? "border-[#C89F5D] bg-gradient-to-r from-[#D9B166] to-[#C89F5D] text-white shadow-sm"
                      : "border-stone-200 bg-white/90 text-stone-700 hover:border-[#C89F5D]/70 hover:bg-white"
                  }`}>
                  <span aria-hidden="true">{tab.emoji}</span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="mx-auto mt-10 max-w-lg rounded-3xl border border-dashed border-[#E5C996] bg-white/85 p-10 text-center backdrop-blur-xs">
            <p className="text-2xl" aria-hidden="true">
              👑
            </p>
            <h3 className="mt-2 text-base font-extrabold text-stone-900">
              Em breve novos projetos de 15 Anos
            </h3>
            <p className="mt-1 text-sm text-stone-600">
              Ainda não temos fotos publicadas nessa categoria, mas montamos a
              sua festa de 15 anos sob medida.
            </p>
            <button
              type="button"
              onClick={() => openWhatsAppProject("Festa de 15 Anos")}
              className="mt-5 inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-stone-900 px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-stone-800">
              <span>Solicitar orçamento de 15 anos</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onConsult={openWhatsAppProject}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
