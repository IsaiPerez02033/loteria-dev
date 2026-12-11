import type { Metadata, Viewport } from "next";
import { Geist, Rye } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const rye = Rye({ variable: "--font-rye", weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Lotería Dev 🫘 — ¡Corre y se va!",
  description:
    "Lotería mexicana multijugador en tiempo real con cartas de cultura dev. Hecho con Supabase Realtime en 90 min.",
};

export const viewport: Viewport = { themeColor: "#E4007C" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-MX" className={`${geistSans.variable} ${rye.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
