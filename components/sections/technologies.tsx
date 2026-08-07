"use client";

import { motion } from "framer-motion";
import { Compass, PenLine, Captions, Palette, AudioLines, PackageCheck } from "lucide-react";
import { StaggerGroup, staggerItem, Reveal } from "@/components/reveal";
import { TimelineDivider } from "@/components/timeline-divider";

const SKILLS = [
  { icon: Compass, label: "Posicionamento e estratégia de conteúdo" },
  { icon: PenLine, label: "Copywriting e roteiro de retenção" },
  { icon: Captions, label: "Legendas animadas e motion graphics" },
  { icon: Palette, label: "Color grading e correção de cor" },
  { icon: AudioLines, label: "Edição de áudio e mixagem" },
  { icon: PackageCheck, label: "Gestão de calendário e entrega por plataforma" },
];

export function Technologies() {
  return (
    <section className="py-28">
      <div className="container">
        <TimelineDivider index={7} label="Competências" />

        <Reveal>
          <h2 className="max-w-xl text-balance font-display text-3xl font-semibold leading-tight sm:text-4xl">
            Competências por trás de cada entrega
          </h2>
        </Reveal>

        <StaggerGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((skill) => (
            <motion.div
              key={skill.label}
              variants={staggerItem}
              whileHover={{ y: -4, borderColor: "#A855F7" }}
              className="flex items-center gap-4 rounded-xl2 border border-line bg-surface/40 p-5 transition-colors"
            >
              <skill.icon className="h-5 w-5 shrink-0 text-violet-light" strokeWidth={1.5} />
              <span className="text-sm text-bone">{skill.label}</span>
            </motion.div>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
