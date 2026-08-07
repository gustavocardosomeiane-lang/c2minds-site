"use client";

import { ShieldCheck, Repeat, MessageSquare } from "lucide-react";
import { Reveal, StaggerGroup, staggerItem } from "@/components/reveal";
import { TimelineDivider } from "@/components/timeline-divider";
import { motion } from "framer-motion";

/**
 * Sem depoimentos reais de clientes disponíveis ainda, a seção constrói
 * confiança pela metodologia e pelo compromisso operacional da agência —
 * sem inventar avaliações. Trocar por depoimentos reais { quote, author,
 * role } assim que existirem.
 */
const COMMITMENTS = [
  {
    icon: ShieldCheck,
    title: "Metodologia validada",
    text: "Todo projeto segue o mesmo processo estruturado — briefing, estratégia, produção e revisão — para garantir consistência em cada entrega.",
  },
  {
    icon: MessageSquare,
    title: "Comunicação transparente",
    text: "Alinhamento direto em cada etapa, com prazos claros e canal aberto para ajustes durante todo o projeto.",
  },
  {
    icon: Repeat,
    title: "Compromisso com o resultado",
    text: "Cada entrega é avaliada contra o objetivo definido no briefing — se não atende à estratégia, revisamos até atender.",
  },
];

export function Testimonials() {
  return (
    <section className="py-28">
      <div className="container">
        <TimelineDivider index={8} label="Compromisso" />

        <Reveal>
          <h2 className="max-w-xl text-balance font-display text-3xl font-semibold leading-tight sm:text-4xl">
            O que sustenta cada entrega da C2 Minds
          </h2>
        </Reveal>

        <StaggerGroup className="mt-14 grid gap-6 md:grid-cols-3">
          {COMMITMENTS.map((item) => (
            <motion.div key={item.title} variants={staggerItem}>
              <div className="flex h-full flex-col gap-4 rounded-xl2 border border-line bg-surface/40 p-6 transition-all duration-300 hover:border-violet/40 hover:shadow-glow-soft">
                <item.icon className="h-6 w-6 text-violet-light" strokeWidth={1.5} />
                <h3 className="font-display text-lg font-medium">{item.title}</h3>
                <p className="text-sm leading-relaxed text-mist">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
