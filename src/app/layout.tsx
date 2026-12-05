import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "Kopi Rasa Nusantara · User Flow Preview",
  description: "Simulasi alur pelanggan, admin, dan manajemen.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={manrope.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}