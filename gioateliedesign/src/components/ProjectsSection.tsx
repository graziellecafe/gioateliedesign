import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Sparkles } from "lucide-react";
import { PROJECTS, UNIVERSES, type ModeId } from "../data/modes";

interface ProjectsSectionProps {
  activeMode: ModeId;
}

export function ProjectsSection({ activeMode }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState("Todos");

  useEffect(() => {
    setSelectedCategory("Todos");
  }, [activeMode]);

  const currentUniverse =
    activeMode === "inicio" ? null : UNIVERSES[activeMode];

  const categories = currentUniverse
    ? currentUniverse.categories
    : ["Todos", "Mario World", "Rose Gold", "Tardezinha", "50/60/70+"];

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesUniverse =
      activeMode === "inicio" || project.universe === activeMode;
    const matchesCategory =
      selectedCategory === "Todos" || project.category === selectedCategory;
    return matchesUniverse && matchesCategory;
  });

  const handleQuote = (title: string) => {
    const msg = encodeURIComponent(
      `Olá Gio Ateliê Design! Vi o projeto "${title}" no site e gostaria de fazer um orçamento.`
    );
    window.open(`https://wa.me/5531999999999?text=${msg}`, "_blank");
  };

  return (
    <section
      id="projetos"
      className="bg-[#FAF8F5] py-14 text-stone-900 sm:py-16">
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4E9D8] px-3.5 py-1 text-xs font-bold tracking-wider text-[#8C6A34] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            {currentUniverse
              ? `Catálogo • ${currentUniverse.label}`
              : "Catálogo de Projetos"}
          </span>

          <h2 className="font-editorial mt-3 text-2xl font-bold sm:text-4xl">
            {currentUniverse
              ? `Nossos Projetos de ${currentUniverse.label}`
              : "Nossos Projetos & Temas"}
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-stone-600">
            Veja decorações montadas no local. Kits completos de 5 peças com
            painéis romanos, mesas de ferro e arcos de balões orgânicos.
          </p>
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-2 sm:mt-8">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? "bg-gradient-to-r from-[#E5C17B] to-[#C89F5D] text-[#1F1A14] shadow-sm"
                    : "border border-stone-200 bg-white text-stone-700 hover:border-[#C89F5D]"
                }`}>
                {cat}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {filteredProjects.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              whileHover={{ y: -6 }}
              className="overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-sm transition-shadow hover:shadow-xl">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <span className="absolute top-3 right-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-stone-800 shadow-sm">
                  {item.badge}
                </span>
              </div>

              <div className="p-5">
                <h3 className="text-base font-bold">{item.title}</h3>
                <p className="mt-1 text-xs text-stone-500">{item.subtitle}</p>

                <button
                  type="button"
                  onClick={() => handleQuote(item.title)}
                  className="mt-5 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-gradient-to-b from-[#F4DC9F] to-[#D9B166] px-4 py-2.5 text-xs font-bold text-[#2E2414] transition-all hover:brightness-105">
                  <MessageCircle className="h-4 w-4" />
                  <span>Orçar no WhatsApp</span>
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
