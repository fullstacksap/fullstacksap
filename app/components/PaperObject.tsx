import Image from "next/image";

/** One of the paper objects from public/town. Decoration, so it has no alt text. */
export default function PaperObject({ name, className = "", sizes = "320px", priority = false }: { name: string; className?: string; sizes?: string; priority?: boolean }) {
  return <Image src={`/town/${name}.webp`} alt="" aria-hidden width={720} height={640} sizes={sizes} priority={priority} draggable={false} className={`object pointer-events-none select-none ${className}`} />;
}
