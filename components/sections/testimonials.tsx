"use client";

import { Quote } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { TimelineDivider } from "@/components/timeline-divider";

/**
 * Nenhum depoimento foi encontrado no portfólio enviado. Para não
 * inventar avaliações de clientes, a seção fica preparada e vazia —
 * basta adicionar objetos { quote, author, role } ao array abaixo
 * assim que houver depoimentos reais.
 */
const TESTIMONIALS: { quote: string; author: string; role: string }[] = [];

export function Testimonials() {
  return (
    <section className="py-28">
      <div className="container">
        <TimelineDivider index={8} label="Depoimentos" />

        <Reveal>
          <h2 className="max-w-xl text-balance font-display text-3xl font-semibold leading-tight sm:text-4xl">
            O que dizem sobre a C2 Minds
          </h2>
        </Reveal>

        {TESTIMONIALS.length === 0 ? (
          <Reveal delay={0.1}>
            <div className="mt-14 flex flex-col items-center gap-4 rounded-xl2 border border-dashed border-line py-16 text-center">
              <Quote className="h-8 w-8 text-mist" strokeWidth={1.2} />
              <p className="max-w-sm text-sm text-mist">
                Espaço reservado para depoimentos de clientes. Assim que os
                primeiros feedbacks chegarem, eles aparecem aqui.
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div key={t.author} className="rounded-xl2 border border-line bg-surface/40 p-6">
                <Quote className="h-5 w-5 text-violet-light" />
                <p className="mt-4 text-sm leading-relaxed text-mist">{t.quote}</p>
                <p className="mt-4 font-display text-sm text-bone">{t.author}</p>
                <p className="text-xs text-mist">{t.role}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
