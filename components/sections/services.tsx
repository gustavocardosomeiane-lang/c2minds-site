"use client";

import { motion } from "framer-motion";
import { Compass, PenLine, Clapperboard, ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { StaggerGroup, staggerItem, Reveal } from "@/components/reveal";
import { TimelineDivider } from "@/components/timeline-divider";

const SERVICES = [
  {
    icon: Compass,
    title: "Estratégia & Posicionamento",
    problem: "Conteúdo sem direção clara não constrói marca — só ocupa espaço no feed.",
    description:
      "Definimos posicionamento, pilares de conteúdo e linha editorial antes de qualquer produção, para que cada publicação empurre a marca na mesma direção.",
    benefits: ["Diagnóstico de posicionamento", "Pilares e linha editorial", "Planejamento de calendário"],
  },
  {
    icon: PenLine,
    title: "Copywriting & Roteiro",
    problem: "Um bom corte não salva um roteiro sem gancho — a atenção se perde nos 3 primeiros segundos.",
    description:
      "Escrevemos roteiros e legendas com gatilhos de retenção e conversão, transformando ideias soltas em narrativas que prendem do início ao fim.",
    benefits: ["Ganchos de retenção", "Estrutura narrativa", "Copy para legendas e CTAs"],
  },
  {
    icon: Clapperboard,
    title: "Produção & Gestão de Conteúdo",
    problem: "Estratégia sem execução consistente não gera crescimento.",
    description:
      "Cuidamos da edição, publicação e organização do conteúdo no dia a dia — cortes para redes sociais, podcasts e YouTube, com ritmo e identidade aplicados a cada entrega.",
    benefits: ["Edição de alto padrão", "Gestão do calendário de publicação", "Adaptação por plataforma"],
  },
];

export function Services() {
  return (
    <section id="servicos" className="py-28">
      <div className="container">
        <TimelineDivider index={2} label="O que fazemos" />

        <Reveal>
          <h2 className="max-w-2xl text-balance font-display text-3xl font-semibold leading-tight sm:text-4xl">
            Da estratégia à entrega, sem ruído no meio
          </h2>
        </Reveal>

        <StaggerGroup className="mt-14 grid gap-6 md:grid-cols-3">
          {SERVICES.map((service) => (
            <motion.div key={service.title} variants={staggerItem}>
              <Card className="flex h-full flex-col">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-violet/25 to-violet-light/15">
                    <service.icon className="h-5 w-5 text-violet-light" strokeWidth={1.5} />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-mist opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
                </div>

                <h3 className="mt-6 font-display text-xl font-medium">{service.title}</h3>
                <p className="mt-3 text-sm italic leading-relaxed text-violet-light/80">
                  {service.problem}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-2 border-t border-line pt-6">
                  {service.benefits.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-xs text-mist">
                      <span className="h-1 w-1 rounded-full bg-violet-light" />
                      {b}
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
