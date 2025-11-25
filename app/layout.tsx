import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "XFI Ecosystem - Multidimensional Metaverse",
  description: "Ecosistema de existencia consciente expandida con economía tokenizada en 30+ dimensiones",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
