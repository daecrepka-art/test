"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { Environment, PerformanceMonitor, ContactShadows } from "@react-three/drei";
import SneakerModel from "./SneakerModel";
import Preloader from "./Preloader";

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      className="w-full h-full"
    >
      <Suspense fallback={null}>
        {/* Luxury Studio Lighting */}
        <Environment preset="city" blur={0.8} background={false} />
        
        <ambientLight intensity={0.5} />
        <spotLight
          position={[10, 10, 5]}
          angle={0.3}
          penumbra={1}
          intensity={1.5}
          castShadow
          shadow-mapSize={[2048, 2048]}
        />
        
        {/* Main Model with Floating Animation */}
        <SneakerModel />
        
        {/* Levitation Effect Shadow */}
        <ContactShadows
          position={[0, -1.5, 0]}
          opacity={0.8}
          blur={2}
          width={4}
          height={4}
          far={2}
          color="#000000"
        />
        
        {/* Adaptive Performance Monitor */}
        <PerformanceMonitor
          onIncline={() => console.log("Performance inclining")}
          onDecline={() => console.log("Performance declining")}
          flipflopRate={500}
        />
      </Suspense>
      
      {/* HTML Preloader Overlay */}
      <Preloader />
    </Canvas>
  );
}
