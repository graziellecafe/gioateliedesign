import { Mail, MapPin } from "lucide-react";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-[#9A7234]/30 bg-[#F2D8C4] py-10 text-[#3F2A22]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Parte Superior: 3 Colunas */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Coluna 1: Logo Oficial do Cabeçalho & Horário */}
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <div className="flex items-center gap-3">
              {/* Ícone de Arco com 'G' (baseado no logo do cabeçalho) */}
              <div className="relative flex h-16 w-12 items-center justify-center rounded-t-full border-2 border-[#C89F5D] bg-gradient-to-b from-[#FFFDF7] to-[#F7ECD4] shadow-xs">
                <div className="pointer-events-none absolute inset-1 rounded-t-full border border-[#DFBE77]/70" />
                <span className="font-editorial text-2xl font-bold text-[#B3863F]">
                  G
                </span>
              </div>
              <div className="flex flex-col text-left leading-none">
                <span className="font-editorial text-xl font-bold tracking-[0.06em] text-[#8C6A34]">
                  GIO ATELIÊ
                </span>
                <span className="mt-1 text-[10px] font-semibold tracking-[0.34em] text-[#B89049]">
                  DESIGN
                </span>
              </div>
            </div>
            <p className="mt-4 text-sm text-[#3F2A22]/85">
              Atendimento com hora marcada.
            </p>
          </div>

          {/* Coluna 2: Navegação */}
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <h3 className="text-sm font-bold tracking-wider text-[#9A7234] uppercase">
              Navegação
            </h3>
            <ul className="mt-3 space-y-2 text-sm font-medium">
              <li>
                <a
                  href="#inicio"
                  className="transition-colors hover:text-[#9A7234]">
                  Início
                </a>
              </li>
              <li>
                <a
                  href="#projetos"
                  className="transition-colors hover:text-[#9A7234]">
                  Nossos Projetos
                </a>
              </li>
              <li>
                <a
                  href="#montar-kit"
                  className="transition-colors hover:text-[#9A7234]">
                  Montar Meu Kit
                </a>
              </li>
              <li>
                <a
                  href="#lembrancinhas"
                  className="transition-colors hover:text-[#9A7234]">
                  Lembrancinhas
                </a>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Contato & Localização */}
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <h3 className="text-sm font-bold tracking-wider text-[#9A7234] uppercase">
              Contato & Localização
            </h3>
            <ul className="mt-3 space-y-3 text-sm text-[#3F2A22]/90">
              <li className="flex items-center justify-center gap-2 md:justify-start">
                <Mail className="h-4 w-4 text-[#9A7234]" />
                <a
                  href="mailto:contato@gioateliedesign.com.br"
                  className="transition-colors hover:text-[#9A7234]">
                  contato@gioateliedesign.com.br
                </a>
              </li>
              <li className="flex items-center justify-center gap-2 md:justify-start">
                <MapPin className="h-4 w-4 text-[#9A7234]" />
                <span>Nova Lima - MG</span>
              </li>
              <li className="pt-1">
                <a
                  href="https://www.instagram.com/gioatelie.design/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#9A7234]/60 bg-white/60 px-3.5 py-1.5 text-xs font-bold text-[#3F2A22] transition-all hover:bg-white/90">
                  <InstagramIcon className="h-3.5 w-3.5 text-[#9A7234]" />
                  <span>@gioatelie.design</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Parte Inferior: sem linha divisória, centralizada */}
        <div className="mt-10 flex justify-center text-center text-xs text-[#3F2A22]/85 sm:text-sm">
          <p>
            © {currentYear} Gio Ateliê Design • Feito com carinho por{" "}
            <a
              href="https://oi-eu-sou-a-cafe.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#3F2A22] underline decoration-[#9A7234] underline-offset-4 transition-colors hover:text-[#9A7234]">
              Grazielle Café
            </a>{" "}
            <span aria-hidden="true">❤️ 👩🏻‍💻</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
