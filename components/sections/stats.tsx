"use client";

import { useCounter } from "@/hooks/use-counter";
import { Reveal } from "@/components/reveal";
import { TimelineDivider } from "@/components/timeline-divider";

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
    <div ref={ref} className="text-center">
      <p className="font-display text-4xl font-semibold text-bone sm:text-5xl">
        {display}
        {!isYear && <span className="text-violet-light">+</span>}
      </p>
      <p className="mt-2 text-sm text-mist">{label}</p>
    </div>
  );
}

export function Stats() {
  return (
    <section className="border-y border-line bg-surface/30 py-20">
      <div className="container">
        <TimelineDivider index={6} label="Em números" />
        <Reveal>
          <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
            {STATS.map((s) => (
              <StatItem key={s.label} {...s} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
