import type { Metadata } from "next";
import { Bodoni_Moda, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/util/components/Navbar";
import Footer from "@/util/components/Footer";
import MotionProvider from "@/util/components/MotionProvider";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CELESTRA '27 · IEI TKMCE",
  description:
    "CELESTRA '27 is the technical symposium of IEI TKMCE — a celebration of innovation, imagination, and engineering.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/logo/logo.png" />
      </head>
      <body className={`${bodoni.variable} ${manrope.variable} antialiased bg-cel-off text-cel-charcoal`}>
        <MotionProvider>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
