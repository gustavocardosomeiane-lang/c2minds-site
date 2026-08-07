"use client";

import { Target, Eye, Compass } from "lucide-react";
import { Reveal, StaggerGroup, staggerItem } from "@/components/reveal";
import { TimelineDivider } from "@/components/timeline-divider";
import { motion } from "framer-motion";

const PILLARS = [
  {
    icon: Target,
    title: "Missão",
    text: "Ajudar marcas, criadores e negócios digitais a construir posicionamento e crescimento real através de conteúdo estratégico de alta performance.",
  },
  {
    icon: Eye,
    title: "Visão",
    text: "Ser referência em estratégia de conteúdo, reconhecida pela metodologia clara, comunicação direta e foco genuíno em resultado.",
  },
  {
    icon: Compass,
    title: "Valores",
    text: "Estratégia antes da execução, identidade em cada entrega e compromisso com o prazo — sem fórmula única para marcas diferentes.",
  },
];

export function About() {
  return (
    <section id="sobre" className="py-28">
      <div className="container">
        <TimelineDivider index={1} label="Sobre a agência" />

        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
              Quem somos
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-mist">
              Somos uma agência de estratégia de conteúdo e crescimento
              digital. Ajudamos marcas a construir posicionamento, autoridade
              e retenção — a produção é onde essa estratégia ganha forma.
            </p>
            <p className="mt-4 leading-relaxed text-mist">
              A C2 Minds foi fundada em 2026 por{" "}
              <span className="text-bone">Gustavo Cardoso</span>. Trabalhamos com
              marcas, criadores de conteúdo, podcasts e empresas de e-commerce
              que precisam de uma direção clara para seu conteúdo — do
              posicionamento ao roteiro, até a entrega final. Nosso foco é
              transformar presença digital em resultado mensurável, com
              método, identidade e propósito comercial.
            </p>
          </Reveal>

          <StaggerGroup className="flex flex-col gap-6">
            {PILLARS.map((pillar) => (
              <motion.div
                key={pillar.title}
                variants={staggerItem}
                className="flex gap-5 rounded-xl2 border border-line bg-surface/40 p-6 transition-all duration-300 hover:border-violet/40 hover:shadow-glow-soft"
              >
                <pillar.icon className="mt-1 h-6 w-6 shrink-0 text-violet-light" strokeWidth={1.5} />
                <div>
                  <h3 className="font-display text-lg font-medium">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{pillar.text}</p>
                </div>
              </motion.div>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
