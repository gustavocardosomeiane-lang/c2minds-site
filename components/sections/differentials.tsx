"use client";

import { motion } from "framer-motion";
import { Zap, MessageCircle, TrendingUp, Palette } from "lucide-react";
import { Card } from "@/components/ui/card";
import { StaggerGroup, staggerItem, Reveal } from "@/components/reveal";
import { TimelineDivider } from "@/components/timeline-divider";

const DIFFERENTIALS = [
  {
    icon: Zap,
    title: "Metodologia estruturada",
    text: "Fluxo de trabalho organizado em etapas claras, do diagnóstico estratégico à entrega final.",
  },
  {
    icon: MessageCircle,
    title: "Comunicação direta",
    text: "Alinhamento de expectativas em cada etapa, sem ruído entre o que foi pedido e o que é entregue.",
  },
  {
    icon: TrendingUp,
    title: "Foco em conversão e retenção",
    text: "Cada peça de conteúdo é pensada para prender atenção e gerar resultado real para a marca.",
  },
  {
    icon: Palette,
    title: "Posicionamento sob medida",
    text: "Estratégia, identidade visual e ritmo de conteúdo ajustados ao tom de cada cliente, sem fórmula única.",
  },
];

export function Differentials() {
  return (
    <section className="py-28">
      <div className="container">
        <TimelineDivider index={5} label="Diferenciais" />

        <Reveal>
          <h2 className="max-w-xl text-balance font-display text-3xl font-semibold leading-tight sm:text-4xl">
            Por que marcas escolhem a C2 Minds
          </h2>
        </Reveal>

        <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2">
          {DIFFERENTIALS.map((item) => (
            <motion.div key={item.title} variants={staggerItem}>
              <Card className="flex h-full items-start gap-5">
                <item.icon className="mt-1 h-6 w-6 shrink-0 text-violet-light" strokeWidth={1.5} />
                <div>
                  <h3 className="font-display text-lg font-medium">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{item.text}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
