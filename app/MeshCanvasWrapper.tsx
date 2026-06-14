"use client";

import dynamic from "next/dynamic";

const MeshCanvas = dynamic(() => import("./MeshCanvas"), { ssr: false });

export default function MeshCanvasWrapper() {
  return <MeshCanvas />;
}
