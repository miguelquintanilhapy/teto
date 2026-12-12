import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { Providers } from "@/components/providers";
import { dadosEstruturados, serializarJsonLd } from "@/lib/dados-estruturados";
import { SITE_DESCRIPTION, SITE_PUBLIC_URL } from "@/lib/links";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

/** Endereço absoluto das imagens de compartilhamento: o domínio de produção na Vercel, ou o local. */
const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3100";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Teto: controle do limite anual do MEI, antes de estourar",
  description: SITE_DESCRIPTION,
  alternates: { canonical: `${SITE_PUBLIC_URL}/` },
  openGraph: {
    url: `${SITE_PUBLIC_URL}/`,
    siteName: "Teto",
    title: "Teto: controle do limite anual do MEI, antes de estourar",
    description: "Saiba quanto falta para o limite do seu MEI, antes de estourar.",
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#000000",
  colorScheme: "dark light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${interTight.variable}`}>
      <body>
        {/* Sem JavaScript, as entradas animadas ficariam presas invisíveis: mostra tudo de uma vez. */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a className="skip" href="#conteudo">
          Pular para o conteúdo
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializarJsonLd(dadosEstruturados()) }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
