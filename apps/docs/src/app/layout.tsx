import type { Metadata } from "next";
import { Instrument_Sans, Cormorant_Garamond } from "next/font/google";
import { Navbar, Footer } from "../shared/components";
import "lenis/dist/lenis.css";
import "@/shared/styles/globals.css";
import "@/shared/styles/tokens.css";
import { SmoothScrollProvider } from "../shared/providers/smooth-scroll-provider";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
});
export const metadata: Metadata = {
  title: "Calarys",
  description:
    "Notas sobre los conceptos que voy aprendiendo, explicados con mis palabras.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${instrumentSans.variable} ${cormorantGaramond.variable} antialiased`}
    >
      <body className="relative w-full min-h-svh flex flex-col">
        <SmoothScrollProvider>
          <Navbar />
          {children}
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
