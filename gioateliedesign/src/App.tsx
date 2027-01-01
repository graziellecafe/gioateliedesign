import { useState } from "react";
import type { ModeId } from "./data/modes";
import { Header } from "./components/Header";
import { HeroAccordion } from "./components/HeroAccordion";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { KitBuilderSection } from "./components/KitBuilderSection";
import { FavorsSection } from "./components/FavorsSection";
import { Footer } from "./components/Footer";

export function App() {
  const [activeMode, setActiveMode] = useState<ModeId>("inicio");

  const scrollToProjects = () => {
    document.getElementById("projetos")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-stone-900">
      <Header activeMode={activeMode} onSelectMode={setActiveMode} />

      <main>
        <HeroAccordion
          activeMode={activeMode}
          onSelectMode={setActiveMode}
          onViewProjects={scrollToProjects}
        />

        <HowItWorksSection />

        <ProjectsSection activeMode={activeMode} />

        <KitBuilderSection activeMode={activeMode} />

        <FavorsSection />
        <Footer />
      </main>
    </div>
  );
}

export default App;
