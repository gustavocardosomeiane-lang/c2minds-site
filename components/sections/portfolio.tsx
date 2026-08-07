"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { StaggerGroup, staggerItem, Reveal } from "@/components/reveal";
import { TimelineDivider } from "@/components/timeline-divider";

const CASES = [
  {
    category: "Coaches e infoprodutores",
    name: "Autoridade em formato curto",
    objective:
      "Transformar aulas e lives longas em conteúdo que constrói autoridade nos primeiros segundos.",
    approach:
      "Roteiro de retenção com gancho imediato, legendas dinâmicas e ritmo de corte pensado para o algoritmo de descoberta.",
    outcome: "Meta: maior tempo de retenção e mais reconhecimento de marca pessoal a cada publicação.",
    video: "/videos/video1.mp4",
    poster: "/videos/video1-poster.jpg",
  },
  {
    category: "Podcasts e canais no YouTube",
    name: "Da gravação longa ao clipe viral",
    objective:
      "Extrair os melhores momentos de episódios longos e transformá-los em cortes com potencial de alcance orgânico.",
    approach:
      "Curadoria de trechos de maior impacto, identidade visual consistente entre cortes e mixagem de áudio otimizada para consumo no celular.",
    outcome: "Meta: ampliar o alcance do episódio original e converter ouvintes em audiência recorrente.",
    video: "/videos/video2.mp4",
    poster: "/videos/video2-poster.jpg",
  },
  {
    category: "Criadores de conteúdo digital",
    name: "Narrativa vertical de alta retenção",
    objective:
      "Construir uma narrativa vertical que prenda atenção do primeiro ao último segundo em formato Reels/TikTok.",
    approach:
      "Estrutura de roteiro em três atos, motion graphics sutis e cortes no tempo certo para sustentar o ritmo da história.",
    outcome: "Meta: aumentar a taxa de conclusão do vídeo e o engajamento por publicação.",
    video: "/videos/video3.mp4",
    poster: "/videos/video3-poster.jpg",
  },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="py-28">
      <div className="container">
        <TimelineDivider index={3} label="Portfólio" />

        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-xl text-balance font-display text-3xl font-semibold leading-tight sm:text-4xl">
              Estudos de caso por estratégia aplicada
            </h2>
            <p className="max-w-sm text-sm text-mist">
              Cada projeto nasce de um objetivo claro — a edição é onde a
              estratégia ganha forma final.
            </p>
          </div>
        </Reveal>

        <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CASES.map((item) => (
            <motion.div key={item.name} variants={staggerItem}>
              <Card className="flex h-full flex-col overflow-hidden p-0">
                <div className="border-b border-line">
                  <video className="aspect-video w-full" controls preload="none" poster={item.poster}>
                    <source src={item.video} type="video/mp4" />
                  </video>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="font-mono text-xs uppercase tracking-widest text-violet-light">
                    {item.category}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-medium text-bone">
                    {item.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist">
                    <span className="text-bone">Objetivo:</span> {item.objective}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-mist">
                    <span className="text-bone">Abordagem:</span> {item.approach}
                  </p>
                  <div className="mt-6 flex items-start gap-2 border-t border-line pt-4 text-xs text-mist">
                    <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-light" />
                    {item.outcome}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
