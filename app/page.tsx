import type { Metadata } from "next";
import "./globals.css";

import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Certifications from "./components/Certifications";
import Faq from "./components/Faq";
import Interactions from "./components/Interactions";
import MeshCanvas from "./components/MeshCanvas";

export const metadata: Metadata = {
  title: "Muhammad Ariff — SAP Consultant Malaysia | S/4HANA, BTP, CPI",
  description:
    "Certified S/4HANA consultant based in Kuala Lumpur, Malaysia. Available for contract, freelance, contract-to-hire, and full-time SAP engagements across Malaysia, Singapore, and remote Southeast Asia. Specializing in S/4HANA implementation, migration, AMS, CPI integration, Fiori, and BTP development.",
  keywords: [
    "SAP consultant Malaysia",
    "S/4HANA consultant KL",
    "freelance SAP developer Malaysia",
    "SAP contractor Kuala Lumpur",
    "SAP BTP developer Malaysia",
    "ABAP developer Malaysia",
    "SAP CPI integration Malaysia",
    "SAP Fiori developer KL",
    "S/4HANA migration consultant SEA",
    "SAP AMS support Malaysia",
    "contract SAP consultant Southeast Asia",
    "hire SAP developer Malaysia",
  ],
  authors: [{ name: "Muhammad Ariff Azman" }],
  creator: "Muhammad Ariff Azman",
  openGraph: {
    title: "Muhammad Ariff — SAP Consultant Malaysia",
    description:
      "Certified S/4HANA consultant based in KL. Open for contract, freelance & full-time. S/4HANA · BTP · CPI · Fiori · ABAP.",
    url: "https://fullstacksap.com",
    siteName: "fullstacksap.com",
    locale: "en_MY",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Ariff — SAP Consultant Malaysia",
    description:
      "Certified S/4HANA consultant based in KL. Open for contract, freelance & full-time.",
  },
  alternates: {
    canonical: "https://fullstacksap.com",
  },
  other: {
    "geo.region": "MY-14",
    "geo.placename": "Kuala Lumpur",
    "geo.position": "3.1390;101.6869",
    ICBM: "3.1390, 101.6869",
  },
};

export default function Home() {
  return (
    <div className="fss-root">
      <Interactions />

      <div className="mesh-wrap">
        <MeshCanvas />
      </div>

      <Nav />
      <Hero />

      <hr className="fss-divider" />
      <Services />

      <hr className="fss-divider" />
      <Certifications />

      <hr className="fss-divider" />
      <Faq />

      <footer className="fss-footer reveal">
        <p className="footer-copy">
          © 2025 fullstacksap.com · Muhammad Ariff Azman · Kuala Lumpur, Malaysia
        </p>
        <div className="footer-links">
          {["Blog", "Projects", "LinkedIn", "Contact"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`}>
              {l}
            </a>
          ))}
        </div>
      </footer>
    </div>
  );
}