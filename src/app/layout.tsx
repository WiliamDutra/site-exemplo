import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Prodan Software — Soluções em Gestão desde 1986",
  description:
    "Software house com mais de 30 anos de experiência em sistemas de gestão para agronegócio e comércio. Mais de 300 clientes ativos em diversos estados do Brasil. Atendimento humano e próximo.",
  keywords: [
    "ERP",
    "software de gestão",
    "agronegócio",
    "comércio",
    "Prodan",
    "Ijuí",
    "sistema comercial",
    "gestão empresarial",
  ],
  authors: [{ name: "Prodan Software" }],
  openGraph: {
    title: "Prodan Software — Soluções em Gestão desde 1986",
    description:
      "Software house com mais de 30 anos de experiência em sistemas de gestão para agronegócio e comércio.",
    type: "website",
    locale: "pt_BR",
    siteName: "Prodan Software",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
