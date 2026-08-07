"use client";

import { useCounter } from "@/hooks/use-counter";
import { StaggerGroup, staggerItem } from "@/components/reveal";
import { TimelineDivider } from "@/components/timeline-divider";
import { motion } from "framer-motion";

/**
 * O portfólio não trazia números de clientes/projetos, então os
 * contadores usam apenas contagens reais do próprio conteúdo (serviços,
 * nichos, competências) em vez de inventar métricas de negócio.
 * Troque por números reais (clientes, projetos, anos) assim que
 * estiverem disponíveis.
 */
const STATS = [
  { value: 2026, label: "Ano de fundação", isYear: true },
  { value: 3, label: "Serviços principais" },
  { value: 4, label: "Nichos atendidos" },
  { value: 6, label: "Competências técnicas" },
];

function StatItem({ value, label, isYear }: { value: number; label: string; isYear?: boolean }) {
  const { ref, display } = useCounter(value, isYear ? 1.8 : 1.2);
  return (
    <motion.div
      variants={staggerItem}
      ref={ref}
      className="group relative overflow-hidden rounded-xl2 border border-line bg-surface/50 px-6 py-10 text-center backdrop-blur-sm transition-all duration-300 hover:border-violet/40 hover:shadow-glow-soft"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(circle at 50% 0%, rgba(168,85,247,0.12), transparent 70%)" }}
        aria-hidden
      />
      <p className="relative font-display text-4xl font-semibold text-bone sm:text-5xl">
        {display}
        {!isYear && <span className="text-violet-light">+</span>}
      </p>
      <p className="relative mt-2 text-sm text-mist">{label}</p>
    </motion.div>
  );
}

export function Stats() {
  return (
    <section className="border-y border-line bg-surface/30 py-20">
      <div className="container">
        <TimelineDivider index={6} label="Em números" />
        <StaggerGroup className="grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-6">
          {STATS.map((s) => (
            <StatItem key={s.label} {...s} />
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
