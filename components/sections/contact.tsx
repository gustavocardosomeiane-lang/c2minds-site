"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { Instagram, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { TimelineDivider } from "@/components/timeline-divider";
import { cn } from "@/lib/utils";

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
}

const initialState: FormState = { name: "", company: "", email: "", phone: "", message: "" };

export function Contact() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(values: FormState) {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!values.name.trim()) next.name = "Informe seu nome.";
    if (!values.email.trim()) {
      next.email = "Informe seu e-mail.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      next.email = "E-mail inválido.";
    }
    if (!values.message.trim()) next.message = "Conte um pouco sobre o projeto.";
    return next;
  }

  function handleChange(field: keyof FormState, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length === 0) {
      // TODO: conectar a um endpoint real (ex.: /api/contact ou serviço de e-mail).
      setSubmitted(true);
      setForm(initialState);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-line bg-surface/60 px-4 py-3 text-sm text-bone placeholder:text-mist/60 outline-none transition-colors focus:border-violet focus:shadow-glow-soft";

  return (
    <section id="contato" className="py-28">
      <div className="container grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <TimelineDivider index={10} label="Contato" />
          <Reveal>
            <h2 className="text-balance font-display text-3xl font-semibold leading-tight sm:text-4xl">
              Vamos criar algo impactante?
            </h2>
            <p className="mt-6 max-w-md text-mist">
              Entre em contato pelo Instagram{" "}
              <a
                href="https://www.instagram.com/c2minds"
                target="_blank"
                rel="noopener noreferrer"
                className="text-violet-light hover:underline"
              >
                @c2minds
              </a>{" "}
              e vamos transformar suas ideias em vídeos que geram resultados.
            </p>

            <div className="mt-10 flex items-center gap-4">
              <a
                href="https://www.instagram.com/c2minds"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da C2 Minds"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-mist transition-colors hover:border-violet hover:text-violet-light"
              >
                <Instagram className="h-5 w-5" />
              </a>
              {/* Placeholders editáveis: adicione o link real quando disponível */}
              <span className="text-xs text-mist/60">
                LinkedIn · GitHub · Behance · YouTube (em breve)
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex h-full flex-col items-center justify-center gap-4 rounded-xl2 border border-violet/30 bg-surface/40 p-12 text-center"
            >
              <CheckCircle2 className="h-10 w-10 text-violet-light" />
              <p className="font-display text-lg">Mensagem enviada!</p>
              <p className="text-sm text-mist">
                Obrigado pelo contato — a C2 Minds responde em breve.
              </p>
              <Button variant="secondary" size="sm" onClick={() => setSubmitted(false)}>
                Enviar outra mensagem
              </Button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <label htmlFor="name" className="mb-2 block text-xs text-mist">
                  Nome
                </label>
                <input
                  id="name"
                  className={cn(inputClass, errors.name && "border-danger")}
                  value={form.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                />
                {errors.name && <p className="mt-1 text-xs text-danger">{errors.name}</p>}
              </div>

              <div className="sm:col-span-1">
                <label htmlFor="company" className="mb-2 block text-xs text-mist">
                  Empresa
                </label>
                <input
                  id="company"
                  className={inputClass}
                  value={form.company}
                  onChange={(e) => handleChange("company", e.target.value)}
                />
              </div>

              <div className="sm:col-span-1">
                <label htmlFor="email" className="mb-2 block text-xs text-mist">
                  E-mail
                </label>
                <input
                  id="email"
                  type="email"
                  className={cn(inputClass, errors.email && "border-danger")}
                  value={form.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                />
                {errors.email && <p className="mt-1 text-xs text-danger">{errors.email}</p>}
              </div>

              <div className="sm:col-span-1">
                <label htmlFor="phone" className="mb-2 block text-xs text-mist">
                  Telefone
                </label>
                <input
                  id="phone"
                  type="tel"
                  className={inputClass}
                  value={form.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="message" className="mb-2 block text-xs text-mist">
                  Mensagem
                </label>
                <textarea
                  id="message"
                  rows={5}
                  className={cn(inputClass, "resize-none", errors.message && "border-danger")}
                  value={form.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                />
                {errors.message && <p className="mt-1 text-xs text-danger">{errors.message}</p>}
              </div>

              <div className="sm:col-span-2">
                <Button type="submit" size="lg" className="w-full sm:w-auto">
                  Enviar mensagem
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
