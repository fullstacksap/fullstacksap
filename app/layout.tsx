import type { Metadata } from "next";
import "./globals.css";
import { Syne, Inter, Geist } from "next/font/google";
import Nav from "./components/Nav";
import Interactions from "./components/Interactions";
import Footer from "./components/Footer";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-syne",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL!),
  title: "Fullstack SAP",
  description: "SAP technical writing and consulting",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cn(syne.variable, inter.variable, "font-sans", geist.variable)}>
      <body>
        <div className="fss-root">
          <Interactions />
          <Nav />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}