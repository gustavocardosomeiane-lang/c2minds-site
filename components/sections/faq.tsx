"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Reveal } from "@/components/reveal";
import { TimelineDivider } from "@/components/timeline-divider";

const FAQS = [
  {
    question: "O que a C2 Minds faz, exatamente?",
    answer:
      "Unimos estratégia, copywriting e produção: definimos posicionamento e linha editorial, escrevemos roteiros com foco em retenção e cuidamos da edição e publicação do conteúdo — tudo dentro de um mesmo processo.",
  },
  {
    question: "A C2 Minds só faz edição de vídeo?",
    answer:
      "Não. A edição é a etapa final de um processo que começa em estratégia e copywriting. Trabalhamos cortes para redes sociais, podcasts e YouTube como execução de um planejamento de conteúdo.",
  },
  {
    question: "Para quem são os serviços da C2 Minds?",
    answer:
      "Atendemos coaches e infoprodutores, e-commerce e lojas virtuais, criadores de conteúdo digital, além de podcasts e canais no YouTube.",
  },
  {
    question: "Como funciona o processo de trabalho?",
    answer:
      "Passamos por briefing, estratégia, produção, revisão, entrega e suporte — com comunicação direta em cada etapa para alinhar expectativas.",
  },
  {
    question: "Como envio minhas gravações ou brief para o projeto?",
    answer:
      "Após o briefing inicial, combinamos o formato de envio de arquivos ideal para o volume e a duração do seu conteúdo.",
  },
  {
    question: "Como entro em contato com a C2 Minds?",
    answer:
      "Pelo formulário desta página ou diretamente pelo Instagram @c2minds.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-28">
      <div className="container max-w-3xl">
        <TimelineDivider index={9} label="Perguntas frequentes" />

        <Reveal>
          <h2 className="text-balance font-display text-3xl font-semibold leading-tight sm:text-4xl">
            Perguntas frequentes
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <Accordion type="single" collapsible className="mt-12">
            {FAQS.map((faq) => (
              <AccordionItem key={faq.question} value={faq.question}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
