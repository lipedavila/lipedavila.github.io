import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://businessmasters.com.br"),
  title: {
    default: "Business Masters | Gestão aplicada para empresas",
    template: "%s | Business Masters",
  },
  description:
    "Diagnóstico empresarial, formação aplicada e um plano de implantação para transformar improviso em controle, margem e crescimento.",
  keywords: [
    "gestão empresarial",
    "diagnóstico empresarial",
    "pequenas e médias empresas",
    "Business Masters",
    "AulaTotal Cognitive",
  ],
  icons: {
    icon: "/aulatotal-cognitive-logo.jpg",
    shortcut: "/aulatotal-cognitive-logo.jpg",
  },
  openGraph: {
    title: "Business Masters — veja antes, decida melhor, mova o negócio",
    description:
      "Uma jornada prática para empresários que querem mais controle, margem, eficiência e capacidade de decisão.",
    type: "website",
    locale: "pt_BR",
    siteName: "Business Masters",
    images: [
      {
        url: "/business-masters-social.png",
        width: 1734,
        height: 907,
        alt: "Business Masters — menos improviso, mais controle, margem e direção",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Business Masters",
    description:
      "Diagnóstico, formação aplicada e implantação para empresas mais viáveis e rentáveis.",
    images: ["/business-masters-social.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${manrope.variable} ${spaceGrotesk.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
