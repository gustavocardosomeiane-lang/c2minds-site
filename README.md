# C2 Minds — Site institucional

Site premium para a C2 Minds, agência criativa de edição de vídeo, gerado
a partir do portfólio enviado (`curriculo_c2minds.pdf`).

## Stack

- Next.js 14 (App Router) + React + TypeScript
- Tailwind CSS
- Framer Motion (animações e scroll reveals)
- Radix UI (accordion do FAQ) + lucide-react (ícones)

## Direção de design

Paleta e tipografia foram escolhidas a partir do próprio ofício da
agência — cor e edição de vídeo — em vez de um template genérico:

- **Cor**: fundo quase-preto (`#09090B`) com identidade roxa C2 Minds
  (`#7C3AED` principal, `#4C1D95` escuro, `#A855F7` claro), aplicada
  em gradientes, glow e glassmorphism sutis em toda a interface.
- **Tipografia**: Space Grotesk (display), Inter (texto) e JetBrains
  Mono (timecodes).
- **Elemento de assinatura**: cada seção é separada por uma régua de
  timeline com timecode (`00:00:0X:00`), referência direta ao ofício
  de cortar vídeo — não é um numerador decorativo genérico.

## Como rodar

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

Para build de produção:

```bash
npm run build
npm start
```

O projeto está pronto para deploy direto na Vercel (`vercel deploy`).

## Conteúdo editável / placeholders

O PDF de origem não trazia alguns dados (números de clientes/projetos,
cases documentados com imagens e resultados, depoimentos, links de
LinkedIn/GitHub/Behance/YouTube). Para não inventar informação, esses
pontos foram deixados como placeholders claramente sinalizados no
código — procure por comentários `// TODO` ou `placeholder` nos
seguintes arquivos:

- `components/sections/portfolio.tsx` — cases por nicho (`CASE_PLACEHOLDERS`)
- `components/sections/testimonials.tsx` — array `TESTIMONIALS` vazio
- `components/sections/stats.tsx` — usa apenas contagens reais do
  conteúdo (serviços, nichos, competências); troque por métricas de
  negócio reais quando disponíveis
- `components/sections/contact.tsx` — links de redes sociais além do
  Instagram
- `components/sections/contact.tsx` — o formulário simula o envio
  (`TODO: conectar a um endpoint real`)
- `app/layout.tsx` — `siteUrl`, imagem de Open Graph (`/og-image.png`,
  ainda não incluída — adicione um arquivo 1200×630 em `public/`)

## Estrutura

```
app/            rotas, layout raiz, loading, globals.css
components/     Navbar, Footer, seções e primitivos de UI
components/ui/  Button, Card, Accordion
lib/            utilitários (cn, toTimecode)
hooks/          use-counter, use-in-view
public/         favicon, manifest, robots.txt, sitemap.xml
```
