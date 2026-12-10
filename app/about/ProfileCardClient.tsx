"use client";

import { useTheme } from "next-themes";
import ProfileCard from "@/components/reactbits/ProfileCard";
import { CONTACT } from "@/lib/site";

export default function ProfileCardClient() {
  const { resolvedTheme } = useTheme();
  return (
    <ProfileCard
      avatarUrl="/ariff.jpg"
      miniAvatarUrl="/ariff-sm.jpg"
      iconUrl="/card-pattern.svg"
      name="Ariff Azman"
      title="SAP Integration & AI Consultant"
      handle="rffgrayson"
      status="Open to work"
      statusColor="#34d399"
      contactText="Book a call"
      onContactClick={() => window.open(CONTACT.cal, "_blank", "noopener,noreferrer")}
      theme={resolvedTheme === "light" ? "light" : "dark"}
      backdropColor="#9cc3e6"
      enableMobileTilt
    />
  );
}
