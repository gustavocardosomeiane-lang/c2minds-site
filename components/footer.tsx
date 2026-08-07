"use client";

import { Instagram, ArrowUp } from "lucide-react";

const SITEMAP = [
  { href: "#sobre", label: "Sobre" },
  { href: "#servicos", label: "Serviços" },
  { href: "#portfolio", label: "Portfólio" },
  { href: "#processo", label: "Processo" },
  { href: "#faq", label: "FAQ" },
  { href: "#contato", label: "Contato" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line py-14">
      <div className="container flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div>
          <a href="#top" className="flex items-center gap-2 font-display text-lg font-semibold">
            <span className="inline-block h-2 w-2 rounded-full bg-violet-light glow-violet" />
            C2 Minds
          </a>
          <p className="mt-3 max-w-xs text-sm text-mist">
            Estratégia de conteúdo e crescimento digital. Fundada em 2026 por
            Gustavo Cardoso.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-mist">
              Mapa do site
            </p>
            <ul className="space-y-2">
              {SITEMAP.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sm text-mist transition-colors hover:text-bone">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-mist">
              Redes sociais
            </p>
            <a
              href="https://www.instagram.com/c2minds"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-mist transition-colors hover:text-bone"
            >
              <Instagram className="h-4 w-4" /> @c2minds
            </a>
          </div>

          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-mist">
              Contato
            </p>
            <a href="#contato" className="text-sm text-mist transition-colors hover:text-bone">
              Solicitar orçamento
            </a>
          </div>
        </div>
      </div>

      <div className="container mt-12 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 sm:flex-row">
        <p className="text-xs text-mist">© {year} C2 Minds. Todos os direitos reservados.</p>
        <a
          href="#top"
          className="flex items-center gap-2 text-xs text-mist transition-colors hover:text-violet-light"
        >
          Voltar ao topo <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
