import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wiblo !",
  description: "wiblo",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>
        <div className="bg-amber-200">Bar de navigation</div>
        <div className="ml-4 mr-4 bg-red-200">{children}</div>
      </body>
    </html>
  );
}
