"use client";

import { motion } from "framer-motion";
import { Reveal, StaggerGroup, staggerItem } from "@/components/reveal";
import { TimelineDivider } from "@/components/timeline-divider";
import { toTimecode } from "@/lib/utils";

const STEPS = [
  { title: "Briefing", text: "Entendemos a marca, o público e o objetivo de cada peça antes de definir qualquer estratégia." },
  { title: "Estratégia", text: "Definimos posicionamento, mensagem e formato de entrega alinhados ao crescimento do cliente." },
  { title: "Produção", text: "Roteiro, corte, legendagem, motion e mixagem de áudio dão forma à estratégia definida." },
  { title: "Revisão", text: "Ajustes finos com comunicação direta para alinhar cada detalhe ao que foi combinado." },
  { title: "Entrega", text: "Exportação organizada nos formatos ideais para cada plataforma, dentro do prazo." },
  { title: "Suporte", text: "Acompanhamento pós-entrega para ajustes pontuais e novas demandas." },
];

export function Process() {
  return (
    <section id="processo" className="py-28">
      <div className="container">
        <TimelineDivider index={4} label="Processo de trabalho" />

        <Reveal>
          <h2 className="max-w-xl text-balance font-display text-3xl font-semibold leading-tight sm:text-4xl">
            Da estratégia à entrega final
          </h2>
        </Reveal>

        <StaggerGroup className="relative mt-16 grid gap-x-8 gap-y-12 md:grid-cols-3">
          <div
            className="absolute left-0 right-0 top-6 hidden h-px bg-line md:block"
            aria-hidden
          />
          {STEPS.map((step, i) => (
            <motion.div key={step.title} variants={staggerItem} className="relative">
              <div className="flex items-center gap-3">
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-violet/30 bg-ink font-mono text-xs text-violet-light shadow-glow-soft">
                  {toTimecode(i + 1).slice(-5, -3)}
                </span>
                <span className="font-mono text-[10px] text-mist">{toTimecode(i + 1)}</span>
              </div>
              <h3 className="mt-5 font-display text-lg font-medium">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{step.text}</p>
            </motion.div>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
