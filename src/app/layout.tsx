/** @format */

import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";

import { weddingData } from "@/data/wedding";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: `The Wedding of ${weddingData.couple.groom.firstName} & ${weddingData.couple.bride.firstName}`,
  description: `Undangan pernikahan ${weddingData.couple.groom.firstName} dan ${weddingData.couple.bride.firstName} di ${weddingData.wedding.venue.city}.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${cormorant.variable} ${manrope.variable}`}>
        {children}
      </body>
    </html>
  );
}
