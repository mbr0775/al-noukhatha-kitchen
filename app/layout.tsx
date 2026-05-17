import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Al Noukhatha Kitchen Qatar | Majboos, Biryani, Grills & Catering",
  description:
    "Order traditional meals, majboos, biryani, grills, seafood, trays, and catering from Al Noukhatha Kitchen in Bani Hajar, Qatar. Contact on WhatsApp or order through Talabat.",
  keywords: [
    "Al Noukhatha Kitchen Qatar",
    "Bani Hajar restaurant",
    "majboos Qatar",
    "biryani Qatar",
    "traditional food Qatar",
    "grills Qatar",
    "catering Qatar",
    "food trays Qatar",
    "Indian restaurant Qatar",
    "seafood meals Qatar",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${roboto.variable} scroll-smooth`}>
      <body>{children}</body>
    </html>
  );
}