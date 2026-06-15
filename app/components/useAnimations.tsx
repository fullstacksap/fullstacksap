"use client";

import { Suspense, useRef, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { useGLTF, useAnimations, Environment } from "@react-three/drei";
import * as THREE from "three";
function Model() {
  const { scene, animations } = useGLTF("/model.glb");
  const ref = useRef<THREE.Group>(null);
  const { actions } = useAnimations(animations, ref);

  useEffect(() => {
    Object.values(actions).forEach(action => action?.play());
  }, [actions]);

  return (
    <primitive
      ref={ref}
      object={scene}
      scale={0.00073}
      position={[0, 0, 0]}
      rotation={[0, Math.PI, 0]}
    />
  );
}

export default function HeroModel() {
  return (
    <div className="hero-model-wrap">
      <Canvas
        camera={{ position: [0, 0, 0.5], fov: 75, near: 0.001, far: 1000 }}
        gl={{ antialias: true, alpha: true }}
        style={{ width: "100%", height: "100%" }}
      >
        <ambientLight intensity={1} />
        <pointLight position={[0, 0, -2]} intensity={3} />
        <Suspense fallback={null}>
          <Model />
          <Environment preset="night" />
        </Suspense>
      </Canvas>
      <div className="hero-model-overlay" />
    </div>
  );
}