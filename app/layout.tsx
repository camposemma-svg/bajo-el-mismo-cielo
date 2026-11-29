import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bajo el mismo cielo | Para mi Anto",
  description: "Una pequeña historia escrita bajo el mismo cielo.",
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
