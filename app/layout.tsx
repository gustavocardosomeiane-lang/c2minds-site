import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = "https://c2minds.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "C2 Minds — Agência Criativa de Edição de Vídeo",
    template: "%s | C2 Minds",
  },
  description:
    "A C2 Minds transforma gravações em conteúdo de alto impacto visual. Cortes para redes sociais, edição de podcasts e vídeos para YouTube com ritmo, identidade e foco em resultado.",
  keywords: [
    "edição de vídeo",
    "cortes para redes sociais",
    "edição de podcast",
    "vídeos para YouTube",
    "agência de edição de vídeo",
    "C2 Minds",
  ],
  authors: [{ name: "Gustavo Cardoso" }],
  creator: "C2 Minds",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "C2 Minds",
    title: "C2 Minds — Agência Criativa de Edição de Vídeo",
    description:
      "Transformamos gravações em conteúdo de alto impacto visual. Cortes, podcasts e vídeos para YouTube com ritmo e propósito comercial.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "C2 Minds" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "C2 Minds — Agência Criativa de Edição de Vídeo",
    description:
      "Cortes para redes sociais, edição de podcasts e vídeos para YouTube com foco em retenção e conversão.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.jpg",
  },
  manifest: "/manifest.json",
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "C2 Minds",
    description:
      "Agência criativa especializada em edição de vídeo para marcas, criadores de conteúdo, podcasts e e-commerce.",
    url: siteUrl,
    founder: { "@type": "Person", name: "Gustavo Cardoso" },
    foundingDate: "2026",
    sameAs: ["https://www.instagram.com/c2minds"],
    areaServed: "BR",
  };

  return (
    <html lang="pt-BR" className="dark">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} grain`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
