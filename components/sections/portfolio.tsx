"use client";

import { motion } from "framer-motion";
import { ImagePlus, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { StaggerGroup, staggerItem, Reveal } from "@/components/reveal";
import { TimelineDivider } from "@/components/timeline-divider";

/**
 * O portfólio enviado não trazia projetos com imagens, problema/solução
 * e resultados documentados — apenas os nichos de atuação da agência.
 * Para não inventar cases, cada card abaixo é um placeholder editável,
 * organizado pelos nichos reais informados. Basta substituir os campos
 * `image`, `description`, `problem`, `solution`, `results` e `stack`
 * assim que os primeiros cases estiverem documentados.
 */
const CASE_PLACEHOLDERS = [
  { category: "Coaches e infoprodutores", name: "Case em produção" },
  { category: "Podcasts e canais no YouTube", name: "Case em produção" },
  { category: "Criadores de conteúdo digital", name: "Case em produção" },
  { category: "E-commerce e lojas virtuais", name: "Case em produção" },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="py-28">
      <div className="container">
        <TimelineDivider index={3} label="Portfólio" />

        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-xl text-balance font-display text-3xl font-semibold leading-tight sm:text-4xl">
              Cases organizados por nicho de atuação
            </h2>
            <p className="max-w-sm text-sm text-mist">
              Espaço reservado para os próximos cases da C2 Minds — cada
              card é editável e pronto para receber imagem, problema,
              solução, tecnologias e resultados reais.
            </p>
          </div>
        </Reveal>

        <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2">
          {CASE_PLACEHOLDERS.map((item, index) => (
            <motion.div key={item.category} variants={staggerItem}>
              <Card className="flex h-full flex-col overflow-hidden p-0">
               <div className="border-b border-line">
  <video
  className="aspect-video w-full"
  controls
  poster={`/videos/video${index + 1}-poster.jpg`}
>
  <source
    src={
      index === 0
        ? "/videos/video1.mp4"
        : index === 1
        ? "/videos/video2.mp4"
        : index === 2
        ? "/videos/video3.mov"
        : ""
    }
    type={index === 2 ? "video/quicktime" : "video/mp4"}
  />
</video>
</div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="font-mono text-xs uppercase tracking-widest text-violet-light">
                    {item.category}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-medium text-bone">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">
                    Adicione aqui o problema do cliente, a solução aplicada
                    pela C2 Minds, as tecnologias usadas e os resultados
                    obtidos.
                  </p>
                  <button
                    disabled
                    className="mt-6 inline-flex w-fit items-center gap-2 text-sm text-mist opacity-60"
                  >
                    Ver detalhes <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </Card>
            </motion.div>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
