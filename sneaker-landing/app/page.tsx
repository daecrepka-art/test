"use client";

import Scene from "@/components/Scene";
import Overlay from "@/components/Overlay";

export default function Home() {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-stealth">
      {/* 3D Canvas Layer */}
      <div className="absolute inset-0 z-0">
        <Scene />
      </div>
      
      {/* HTML UI Layer */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="w-full h-full pointer-events-auto">
          <Overlay />
        </div>
      </div>
    </div>
  );
}
