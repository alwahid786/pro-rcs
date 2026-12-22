import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { ContactSection } from "@/components/landing-page";
import { MotionProvider } from "@/components/ui/motion";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-archivo",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "PRO RCS Restaurant Consulting Services",
  description:
    "RCS turns proven restaurant concepts into franchise systems so location #20 runs exactly like location #1. Franchise development across the U.S., Canada and the GCC.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} ${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col overflow-x-clip bg-background font-sans text-text">
        <MotionProvider>
          <Header />
          <main className="flex-1">
            {children}
            {/* every page ends with the booking form, so "#contact" works everywhere */}
            <ContactSection />
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
