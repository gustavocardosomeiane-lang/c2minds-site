"use client";

import { motion } from "framer-motion";
import { Scissors, Mic, Youtube, ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { StaggerGroup, staggerItem, Reveal } from "@/components/reveal";
import { TimelineDivider } from "@/components/timeline-divider";

const SERVICES = [
  {
    icon: Scissors,
    title: "Cortes para Redes Sociais",
    description:
      "Vídeos verticais e rápidos para Instagram Reels, TikTok e Shorts, com legendas, motion e hooks que prendem a atenção.",
    benefits: ["Legendas animadas", "Hooks nos primeiros segundos", "Formato ideal por plataforma"],
  },
  {
    icon: Mic,
    title: "Edição de Podcasts",
    description:
      "Corte de longa duração, ajuste de áudio, inserção de capas, cortes virais para divulgação e versões para redes sociais.",
    benefits: ["Ajuste e mixagem de áudio", "Cortes virais para divulgação", "Capas e identidade visual"],
  },
  {
    icon: Youtube,
    title: "Vídeos para YouTube",
    description:
      "Edição completa com intro, cards, zooms, memes, sons e dinâmica de retenção de audiência.",
    benefits: ["Ritmo focado em retenção", "Zooms, memes e efeitos sonoros", "Cards e elementos de intro"],
  },
];

export function Services() {
  return (
    <section id="servicos" className="py-28">
      <div className="container">
        <TimelineDivider index={2} label="O que fazemos" />

        <Reveal>
          <h2 className="max-w-2xl text-balance font-display text-3xl font-semibold leading-tight sm:text-4xl">
            Serviços pensados para cada formato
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
