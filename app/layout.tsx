import type { Metadata, Viewport } from "next";
import { Alfa_Slab_One, Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/lib/i18n";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], style: ["normal", "italic"] });
const slab = Alfa_Slab_One({ variable: "--font-slab", weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Lotería Dev — Mexican Lotería meets dev culture",
  description:
    "Mexican Lotería meets dev culture — real-time multiplayer bingo built with Supabase. / Lotería mexicana multijugador en tiempo real con cartas de cultura dev.",
};

export const viewport: Viewport = { themeColor: "#F4EBD9", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-MX" className={`${inter.variable} ${fraunces.variable} ${slab.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
