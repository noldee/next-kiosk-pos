import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

export const metadata: Metadata = {
  title: "Quiosco Next.js con App Router y Prisma",
  description: "Sistema de gestión de quiosco con Next.js y Prisma",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className="h-full">
      <body
        className={`${inter.className} min-h-screen bg-gray-100 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
