"use client";

import { useEffect, useRef, useState } from "react";
import SapDiagram from "./SapDiagram";
import CodeWindow from "./CodeWindow";
import { SAP_FLOW } from "./sap-flow-steps";

/** The system map and the code behind it. The map lights up when you reach it. */
export default function Dots() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setOn(true), { threshold: 0.45 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14">
      <div ref={ref}>
        <SapDiagram on={on} />
      </div>
      <CodeWindow steps={SAP_FLOW} label="From cf login to deployment" />
    </div>
  );
}
