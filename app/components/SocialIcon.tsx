import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { Globe } from "lucide-react";

/** Brand icons come from react-icons (Font Awesome); never hand-drawn. */
const ICONS = { LinkedIn: FaLinkedin, GitHub: FaGithub, X: FaXTwitter } as const;

export default function SocialIcon({ label, className = "size-4" }: { label: string; className?: string }) {
  const Icon = ICONS[label as keyof typeof ICONS] ?? Globe;
  return <Icon aria-hidden className={className} />;
}
