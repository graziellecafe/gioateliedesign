export type ModeId = "inicio" | "infantil" | "15anos" | "adulto";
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
  useEditorialFont: boolean;
  stripBg: string;
  expandedBg: string;
  tabBg: string;
  tabText: string;
  tabFadeColor: string;
  tabPreviewImage: string;
  tabPreviewPosition: string;
  pillActive: string;
  ctaButton: string;
  accentColor: string;
  stageImage: string;
  stageTransparent?: boolean;
  stageTag: string;
  categories: string[];
}

export const UNIVERSE_ORDER: UniverseId[] = ["infantil", "15anos", "adulto"];

export const UNIVERSES: Record<UniverseId, UniverseConfig> = {
  infantil: {
    id: "infantil",
    label: "Infantil",
    shortLabel: "INFANTIL",
    emoji: "🎈",
    badge: "FESTAS INFANTIS QUE ENCANTAM",
    titleLine1: "A Magia da Infância",
    titleLine2: "em Cada Detalhe.",
    subtitle: "Do Mario World à Patrulha Canina, Minnie e Sereia!",
    description:
      "Aluguel de painéis temáticos, trio de mesas de ferro coloridas, arcos de balões desconstruídos e kits completos com montagem ao vivo no local.",
    ctaLabel: "Ver Temas Infantis",
    hint: "Passe o mouse nas letras e clique nos balões para estourar!",
    useEditorialFont: false,
    stripBg: "bg-gradient-to-b from-[#DDF1FF] via-[#EDF7FF] to-[#F7FBFF]",
    expandedBg: "bg-gradient-to-br from-[#D8EEFF] via-[#ECF6FF] to-[#F7FBFF]",
    tabBg: "bg-[#DCEFFF]",
    tabText: "text-[#1E4E79]",
    tabFadeColor: "#DCEFFF",
    tabPreviewImage: "/images/palco-inicio.png",
    tabPreviewPosition: "19% 78%",
    pillActive:
      "bg-gradient-to-r from-[#2D9CDB] to-[#F2994A] text-white shadow-md",
    ctaButton:
      "bg-gradient-to-r from-[#2D9CDB] to-[#F2994A] text-white hover:brightness-105",
    accentColor: "#2D9CDB",
    stageImage: "/images/palco-mario.png",
    stageTransparent: true,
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
    hint: "Letreiros de neon e balões interativos para estourar!",
    useEditorialFont: true,
    stripBg: "bg-gradient-to-b from-[#FCE6EE] via-[#FDF1F5] to-[#FFF6F8]",
    expandedBg: "bg-gradient-to-br from-[#FCE8EF] via-[#FFF4F7] to-[#F9E6DF]",
    tabBg: "bg-[#F8D8E3]",
    tabText: "text-[#7A354E]",
    tabFadeColor: "#F8D8E3",
    tabPreviewImage: "/images/palco-inicio.png",
    tabPreviewPosition: "45% 78%",
    pillActive:
      "bg-gradient-to-r from-[#D97C94] to-[#E5B887] text-white shadow-md",
    ctaButton:
      "bg-gradient-to-r from-[#D97C94] to-[#C89B6E] text-white hover:brightness-105",
    accentColor: "#D97C94",
    stageImage: "/images/palco-15anos.png",
    stageTransparent: true,
    stageTag: "15 Anos Rose Gold • Neon 15",
    categories: ["Todos", "Rose Gold", "Jardim Encantado", "Noite Glam"],
  },
  adulto: {
    id: "adulto",
    label: "Adulto",
    shortLabel: "ADULTO",
    emoji: "✨",
    badge: "CELEBRAÇÕES ADULTAS • 50+ & NOIVAS",
    titleLine1: "Celebre seus melhores",
    titleLine2: "momentos com estilo.",
    subtitle: "De aniversários e celebrações 50+ a noivados e mini weddings!",
    description:
      'Aluguel de painéis romanos vazados, trio de mesas de ferro dourado, arcos de balões em tons terrosos e metálicos, letreiro neon "Celebre" e montagem completa no local.',
    ctaLabel: "Ver Projetos Adulto",
    hint: "Clique nos balões dourados e terracota para estourar!",
    useEditorialFont: true,
    stripBg: "bg-gradient-to-b from-[#F5C5A3] via-[#F2B892] to-[#E9A982]",
    expandedBg: "bg-gradient-to-br from-[#FBE9D7] via-[#FFF4E8] to-[#F4CFAF]",
    tabBg: "bg-[#D89572]",
    tabText: "text-white",
    tabFadeColor: "#D89572",
    tabPreviewImage: "/images/palco-inicio.png",
    tabPreviewPosition: "78% 78%",
    pillActive:
      "bg-gradient-to-r from-[#D9704A] to-[#E5A952] text-white shadow-md",
    ctaButton:
      "bg-gradient-to-r from-[#D9704A] to-[#C8964B] text-white hover:brightness-105",
    accentColor: "#D9704A",
    stageImage: "/images/palco-adulto.png",
    stageTransparent: true,
    stageTag: "Adulto Celebre • 50+ & Noivas",
    categories: [
      "Todos",
      "Tardezinha",
      "50/60/70+",
      "Boho Sunset",
      "Noivas & Mini Wedding",
    ],
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "mario-world",
    universe: "infantil",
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
    image: "/images/palco-15anos.png",
  },
  {
    id: "tardezinha-pagode",
    universe: "adulto",
    category: "50/60/70+",
    title: "Celebre Terracota & Champagne",
    subtitle: "Painel Romano + Neon Celebre + Balões Terrosos",
    badge: "Tendência",
    image: "/images/palco-adulto.png",
  },
];
