/**
 * The fullstackSAP logo: the angular F mark plus the name, with "SAP" in blue.
 * Files live in public/brand/ (mark, app icon, wordmark for light and dark).
 */
export function BrandMark({ className = "size-5" }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- tiny static SVG, no optimisation needed
  return <img src="/brand/mark.svg" alt="" aria-hidden width={20} height={20} className={className} />;
}

export function BrandName({ className = "" }: { className?: string }) {
  return (
    <span className={className}>
      fullstack<span className="text-brand">SAP</span>
    </span>
  );
}
