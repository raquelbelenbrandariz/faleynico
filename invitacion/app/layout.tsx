import type { Metadata } from "next";
import { Cormorant_Garamond, Cinzel, Jost } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["normal", "italic"],
  variable: "--f-cormorant",
});
const cinzel = Cinzel({ subsets: ["latin"], weight: ["400", "500"], variable: "--f-cinzel" });
const jost = Jost({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--f-jost" });

export const metadata: Metadata = {
  metadataBase: new URL("https://faleynico.vercel.app"),
  title: "Fale & Nico · 06.03.2027",
  description: "¡Nos casamos! Guardá la fecha: 6 de marzo de 2027.",
  openGraph: {
    title: "Fale & Nico · 06.03.2027",
    description: "¡Nos casamos! Guardá la fecha: 6 de marzo de 2027.",
    type: "website",
    images: ["/fotos/hero.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${cormorant.variable} ${cinzel.variable} ${jost.variable}`}>
      <body>{children}</body>
    </html>
  );
}
