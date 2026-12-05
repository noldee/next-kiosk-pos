import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

export const metadata: Metadata = {
  title: "Fresh Coffee | Tu pausa, a tu manera",
  description: "Explora el menú de Fresh Coffee y prepara tu pedido.",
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
