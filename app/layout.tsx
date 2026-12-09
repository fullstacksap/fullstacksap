import type { Metadata } from "next";
import "./globals.css";
import { Syne, Inter, JetBrains_Mono } from "next/font/google";
import Nav from "./components/Nav";
import Interactions from "./components/Interactions";
import Footer from "./components/Footer";
import { cn } from "@/lib/utils";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-syne",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s · ${SITE_NAME}` },
  description: "Structured SAP guides and field notes, starting from the basics.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={cn("dark font-sans", syne.variable, inter.variable, mono.variable)}
    >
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