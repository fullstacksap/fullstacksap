import type { Metadata } from "next";
import "./globals.css";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Certifications from "./components/Certifications";
import Faq from "./components/Faq";
import SideNav from "./components/sideNav";

export const metadata: Metadata = {
  title: "Full Stack SAP — S/4HANA, ABAP, CAP, CPI, Fiori, BTP",
  description:
    "Technical articles, guides, and deep dives on SAP S/4HANA, ABAP (classic & RAP/CDS), CPI/Integration Suite, Fiori, and BTP development — written from real implementation and AMS work.",
  keywords: [
    "SAP blog",
    "S/4HANA tutorial",
    "ABAP RAP development",
    "SAP CPI iFlow guide",
    "SAP Fiori development guide",
    "SAP BTP tutorial",
    "SAP integration suite",
    "ABAP CDS views",
    "SAP technical blog",
    "S/4HANA AMS guide",
    "SAP developer resources",
  ],
  authors: [{ name: "Muhammad Ariff Azman" }],
  creator: "Muhammad Ariff Azman",
  openGraph: {
    title: "Full Stack SAP",
    description:
      "Technical articles and guides on SAP S/4HANA, BTP, CPI, ABAP, and Fiori development.",
    url: "https://fullstacksap.com",
    siteName: "fullstacksap.com",
    locale: "en_MY",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Full Stack SAP",
    description:
      "Technical articles and guides on SAP S/4HANA, BTP, CPI, ABAP, and Fiori development.",
  },
  alternates: {
    canonical: "https://fullstacksap.com",
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <hr className="fss-divider" />
      <Services />
      <hr className="fss-divider" />
      <Certifications />
      <hr className="fss-divider" />
      <Faq />
      <SideNav />
    </>
  );
}