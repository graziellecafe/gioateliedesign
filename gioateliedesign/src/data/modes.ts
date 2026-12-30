export type ModeId = "inicio" | "crianca" | "15anos" | "tardezinha" | "50plus";
export type UniverseId = Exclude<ModeId, "inicio">;

export interface ProjectItem {
  id: string;
  universe: UniverseId;
  category: string;
  title: string;
  subtitle: string;
  badge: string;
  image: string;
}

export interface UniverseConfig {
  id: UniverseId;
  label: string;
  shortLabel: string;
  emoji: string;
  badge: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  description: string;
  ctaLabel: string;
  hint: string;
  isDark: boolean;
  useEditorialFont: boolean;
  stripBg: string;
  expandedBg: string;
  tabBg: string;
  tabText: string;
  pillActive: string;
  ctaButton: string;
  accentColor: string;
  balloonColors: string[];
  stageImage: string;
  stageTag: string;
  categories: string[];
}

export const UNIVERSE_ORDER: UniverseId[] = [
  "crianca",
  "15anos",
  "tardezinha",
  "50plus",
];

export const UNIVERSES: Record<UniverseId, UniverseConfig> = {
  crianca: {
    id: "crianca",
    label: "Modo Criança",
    shortLabel: "MODO CRIANÇA",
    emoji: "🎈",
    badge: "FESTAS INFANTIS QUE ENCANTAM",
    titleLine1: "A Magia da Infância",
    titleLine2: "em Cada Detalhe.",
    subtitle: "Do Mario World à Patrulha Canina, Minnie e Sereia!",
    description:
      "Aluguel de painéis temáticos, trio de mesas de ferro coloridas, arcos de balões desconstruídos e kits completos com montagem ao vivo no local.",
    ctaLabel: "Ver Temas Infantis",
    hint: "Passe o mouse nas letras e toque nos balões para brincar!",
    isDark: false,
    useEditorialFont: false,
    stripBg: "bg-gradient-to-b from-[#E1F3FF] via-[#F2F9FF] to-[#FFF9EE]",
    expandedBg: "bg-gradient-to-br from-[#E2F4FF] via-[#F7FBFF] to-[#FFF9EE]",
    tabBg: "bg-[#DCEFFF]",
    tabText: "text-[#1E4E79]",
    pillActive:
      "bg-gradient-to-r from-[#2D9CDB] to-[#F2994A] text-white shadow-md",
    ctaButton:
      "bg-gradient-to-r from-[#2D9CDB] to-[#F2994A] text-white hover:brightness-105",
    accentColor: "#2D9CDB",
    balloonColors: ["#EB5757", "#2F80ED", "#F2C94C", "#27AE60"],
    stageImage: "/images/palco-mario.jpg",
    stageTag: "Super Mario World • Kit 5 Peças",
    categories: [
      "Todos",
      "Mario World",
      "Patrulha Canina",
      "Minnie & Mickey",
      "Sereia",
    ],
  },
  "15anos": {
    id: "15anos",
    label: "15 Anos",
    shortLabel: "15 ANOS",
    emoji: "👑",
    badge: "DEBUTANTE • 15 ANOS DOS SONHOS",
    titleLine1: "Seus 15 Anos",
    titleLine2: "com Brilho e Encanto.",
    subtitle: "Do clássico Rose Gold ao Jardim Encantado e Noite Estrelada!",
    description:
      'Aluguel de painéis romanos vazados, trio de mesas de ferro dourado, arcos de balões orgânicos rose gold, letreiro neon "15" e suportes montados no local.',
    ctaLabel: "Ver Projetos 15 Anos",
    hint: "Letreiros de neon interativos e balões que reagem ao mouse!",
    isDark: false,
    useEditorialFont: true,
    stripBg: "bg-gradient-to-b from-[#FCE7EE] via-[#FDF2F6] to-[#FFF6F2]",
    expandedBg: "bg-gradient-to-br from-[#FCE8EF] via-[#FFF4F7] to-[#F9E6DF]",
    tabBg: "bg-[#F8D8E3]",
    tabText: "text-[#7A354E]",
    pillActive:
      "bg-gradient-to-r from-[#D97C94] to-[#E5B887] text-white shadow-md",
    ctaButton:
      "bg-gradient-to-r from-[#D97C94] to-[#C89B6E] text-white hover:brightness-105",
    accentColor: "#D97C94",
    balloonColors: ["#E6A4B4", "#D4A373", "#F3D5DE", "#C9A9A6"],
    stageImage: "/images/palco-15anos.jpg",
    stageTag: "15 Anos Rose Gold • Neon 15",
    categories: ["Todos", "Rose Gold", "Jardim Encantado", "Noite Glam"],
  },
  tardezinha: {
    id: "tardezinha",
    label: "Tardezinha",
    shortLabel: "TARDEZINHA",
    emoji: "🌅",
    badge: "TARDEZINHA • PÔR DO SOL & PAGODE",
    titleLine1: "O Clima do Pôr do Sol",
    titleLine2: "em Cada Detalhe.",
    subtitle: "Tardezinha, Pagodinho, Boho Sunset e Boteco Chic!",
    description:
      "Aluguel de painéis romanos vazados, trio de mesas de ferro, arcos de balões em tons terrosos, capim dos pampas e kits completos montados no local.",
    ctaLabel: "Ver Projetos Tardezinha",
    hint: "Toque para iluminar e personalizar as peças do pôr do sol!",
    isDark: false,
    useEditorialFont: true,
    stripBg: "bg-gradient-to-b from-[#F5C5A3] via-[#F2B892] to-[#E9A982]",
    expandedBg: "bg-gradient-to-br from-[#FBE9D7] via-[#FFF4E8] to-[#F4CFAF]",
    tabBg: "bg-[#D89572]",
    tabText: "text-white",
    pillActive:
      "bg-gradient-to-r from-[#D9704A] to-[#E5A952] text-white shadow-md",
    ctaButton:
      "bg-gradient-to-r from-[#D9704A] to-[#E09F4D] text-white hover:brightness-105",
    accentColor: "#D9704A",
    balloonColors: ["#C85A32", "#E09F3E", "#8A9A5B", "#E8B89A"],
    stageImage: "/images/palco-tardezinha.jpg",
    stageTag: "Tardezinha Boho Sunset • Kit 5 Peças",
    categories: ["Todos", "Tardezinha", "Boho Sunset", "Boteco Chic"],
  },
  "50plus": {
    id: "50plus",
    label: "50/60/70+",
    shortLabel: "50/60/70+",
    emoji: "✨",
    badge: "CELEBRAÇÕES 50, 60, 70+ • LUXO E ELEGÂNCIA",
    titleLine1: "Celebre seus melhores",
    titleLine2: "anos com elegância.",
    subtitle: "A sofisticação que a sua história merece.",
    description:
      "Aluguel de painéis romanos vazados, trio de mesas de ferro dourado, arcos de balões metálicos e kits 5 peças sofisticados com letreiro neon e iluminação especial.",
    ctaLabel: "Ver Projetos 50+ / 70+",
    hint: "Letreiros de neon interativos e balões que reagem ao mouse!",
    isDark: true,
    useEditorialFont: true,
    stripBg: "bg-gradient-to-b from-[#1A1714] via-[#262019] to-[#12100E]",
    expandedBg: "bg-gradient-to-br from-[#171411] via-[#241E17] to-[#0F0D0B]",
    tabBg: "bg-[#1F1B17]",
    tabText: "text-[#E5C17B]",
    pillActive:
      "bg-gradient-to-r from-[#3A3024] to-[#1E1A15] text-[#F3D79B] border border-[#D4AF63]/50 shadow-md",
    ctaButton:
      "bg-gradient-to-r from-[#DFBE77] to-[#C29647] text-[#1A1612] hover:brightness-105",
    accentColor: "#DFBE77",
    balloonColors: ["#D4AF37", "#2B2B2B", "#F3E5AB", "#B8860B"],
    stageImage: "/images/palco-50plus.jpg",
    stageTag: "50, 60 & 70 Anos • Ouro & Preto",
    categories: ["Todos", "50 Anos", "60 Anos", "70 Anos"],
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "mario-world",
    universe: "crianca",
    category: "Mario World",
    title: "Super Mario World",
    subtitle: "Kit 5 Peças Completo • Montagem no Local",
    badge: "Mais Pedido",
    image: "/images/palco-mario.jpg",
  },
  {
    id: "15-rose-gold",
    universe: "15anos",
    category: "Rose Gold",
    title: "15 Anos Rose Gold & Pérola",
    subtitle: "Painel Romano + Neon 15 + Mesas Douradas",
    badge: "Mais Pedido",
    image: "/images/palco-15anos.jpg",
  },
  {
    id: "tardezinha-pagode",
    universe: "tardezinha",
    category: "Tardezinha",
    title: "Tardezinha & Pagodinho",
    subtitle: "Painel Terracota + Neon + Balões Sunset",
    badge: "Tendência",
    image: "/images/palco-tardezinha.jpg",
  },
  {
    id: "50-ouro-preto",
    universe: "50plus",
    category: "50 Anos",
    title: "Celebração 50/60/70+ Ouro & Preto",
    subtitle: "Painel Preto Fosco + Neon + Balões Metálicos",
    badge: "Luxo",
    image: "/images/palco-50plus.jpg",
  },
];
