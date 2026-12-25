import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { seoDescription, seoTitle, siteUrl } from "@/lib/seo";
import "./globals.css";

const headingFont = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["500", "600", "700"],
});

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: seoTitle,
  description: seoDescription,
  applicationName: "Limone Gramado",
  icons: {
    icon: [
      {
        url: "/assets/limone-logo-monogram.png",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/assets/limone-logo-monogram.png",
        type: "image/png",
      },
    ],
  },
  alternates: {
    canonical: "/",
  },
  keywords: [
    "limoncello gramado",
    "licor de limao gramado",
    "limone gramado",
    "limoncello artesanal",
    "hotel gramado",
    "restaurante gramado",
    "carta de drinks",
    "welcome drink",
    "eventos em gramado",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: seoTitle,
    description: seoDescription,
    url: siteUrl,
    siteName: "Limone Gramado",
    images: [
      {
        url: "/assets/limoncello-500ml-catalogo.png",
        width: 1024,
        height: 1536,
        alt: "Limoncello artesanal Limone Gramado de 500 ml",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: seoTitle,
    description: seoDescription,
    images: ["/assets/limoncello-500ml-catalogo.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={`${headingFont.variable} ${bodyFont.variable} font-[var(--font-body)] antialiased`}>{children}</body>
    </html>
  );
}



