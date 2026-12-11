import type { Metadata, Viewport } from "next";
import { Alfa_Slab_One, Fraunces, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], style: ["normal", "italic"] });
const slab = Alfa_Slab_One({ variable: "--font-slab", weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Lotería Dev — la lotería de tu chamba, en tiempo real",
  description:
    "Lotería mexicana multijugador en tiempo real con 24 cartas originales de cultura dev. Hecho con Supabase Realtime.",
};

export const viewport: Viewport = { themeColor: "#F4EBD9", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-MX" className={`${inter.variable} ${fraunces.variable} ${slab.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
