"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image"

// Deterministic pseudo-waveform (avoids Math.random() hydration mismatches between server and client)
const BARS = Array.from({ length: 48 }).map((_, i) => {
  const wave = Math.sin(i * 0.7) * 0.5 + Math.sin(i * 1.9) * 0.3 + Math.sin(i * 0.35) * 0.2;
  return Math.round(30 + wave * 60);
});

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-20">
      {/* ambient background */}
      <div className="pointer-events-none absolute inset-0 bg-grade-radial" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(#241E30 1px, transparent 1px), linear-gradient(90deg, #241E30 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
        aria-hidden
      />

      {/* floating elements */}
      <motion.div
        className="pointer-events-none absolute right-[8%] top-[22%] hidden h-40 w-40 rounded-full border border-violet/30 md:block"
        animate={{ y: [0, -18, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />
      <motion.div
        className="pointer-events-none absolute left-[6%] bottom-[18%] hidden h-24 w-24 rounded-full bg-violet-dark/25 blur-xl md:block"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />

      <div className="container relative grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line px-4 py-1.5 font-mono text-xs text-mist"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-violet-light glow-violet" />
            Estratégia de conteúdo & crescimento digital desde 2026
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
          >
            Estratégia que se vê.
            <br />
            <span className="grade-text">Conteúdo que retém.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-xl text-balance text-lg text-mist"
          >
            A C2 Minds une posicionamento, copywriting e produção de alta
            performance para transformar marcas, criadores e negócios digitais
            em referências dentro do seu nicho — com conteúdo pensado para
            reter atenção e converter.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button size="lg" asChild>
              <a href="#contato">
                Solicitar orçamento
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <a href="#portfolio">
                <Play className="h-4 w-4" />
                Ver projetos
              </a>
            </Button>
          </motion.div>
        </div>

        {/* animated waveform / timeline visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="relative rounded-xl2 border border-line bg-surface/60 p-6 backdrop-blur-sm"
        >
          <div className="mb-4 flex items-center justify-between font-mono text-xs text-mist">
            <span>C2 MINDS</span>
            <span className="text-violet-light">00:00:47:12</span>
          </div>
          <div className="flex h-40 items-end gap-[3px]" aria-hidden>
            {BARS.map((h, i) => (
              <motion.span
                key={i}
                className="w-full rounded-full bg-gradient-to-t from-violet-dark to-violet-light"
                style={{ height: `${h}%` }}
                animate={{ scaleY: [0.6, 1, 0.6] }}
                transition={{
                  duration: 1.6 + (i % 5) * 0.15,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.02,
                }}
              />
            ))}
          </div>
          <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-line">
            <div className="h-full w-1/3 animate-scrub bg-[length:200%_100%] bg-gradient-to-r from-violet-dark via-violet to-violet-light" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
