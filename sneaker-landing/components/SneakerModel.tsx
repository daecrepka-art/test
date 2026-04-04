"use client";

import { useGLTF, Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useEffect } from "react";
import * as THREE from "three";
import { dampC } from "maath/easing";
import { useSneakerStore } from "@/store/useSneakerStore";

export default function SneakerModel() {
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial | null>(null);
  
  // Read color from Zustand store - transient update pattern
  const targetColor = useSneakerStore((state) => state.color);
  
  // Load GLTF model
  const { scene, nodes, materials } = useGLTF("/models/sneaker.glb");
  
  // Clone materials to avoid mutating GLTF cache
  // This is critical for preventing side effects when multiple instances exist
  useEffect(() => {
    if (materials) {
      // Search for material with name containing "Upper", "Main", or first MeshStandardMaterial
      let targetMaterial: THREE.Material | undefined;
      
      // Priority 1: Material name contains "Upper"
      targetMaterial = Object.values(materials).find(
        (m) => m.name.toLowerCase().includes("upper")
      );
      
      // Priority 2: Material name contains "Main"
      if (!targetMaterial) {
        targetMaterial = Object.values(materials).find(
          (m) => m.name.toLowerCase().includes("main")
        );
      }
      
      // Priority 3: First MeshStandardMaterial
      if (!targetMaterial) {
        targetMaterial = Object.values(materials).find(
          (m): m is THREE.MeshStandardMaterial => 
            m instanceof THREE.MeshStandardMaterial
        );
      }
      
      // Clone the material if found and it hasn't been cloned yet
      if (targetMaterial && !targetMaterial.userData.cloned) {
        const cloned = targetMaterial.clone();
        cloned.userData.cloned = true;
        
        // Replace in the material object
        const matName = targetMaterial.name;
        if (matName && materials[matName as keyof typeof materials]) {
          (materials[matName as keyof typeof materials] as THREE.Material) = cloned;
        }
        
        materialRef.current = cloned as THREE.MeshStandardMaterial;
      }
    }
  }, [materials]);
  
  useFrame((state, delta) => {
    // Smooth color interpolation using maath dampC
    // This runs at 60FPS without triggering React re-renders
    if (materialRef.current && targetColor) {
      const targetColorObj = new THREE.Color(targetColor);
      dampC(materialRef.current.color, targetColorObj, 0.15, delta);
    }
    
    // Subtle rotation on mouse move for interactivity
    if (groupRef.current) {
      groupRef.current.rotation.y += state.pointer.x * 0.01;
    }
  });
  
  return (
    <Float
      speed={2}
      rotationIntensity={0.5}
      floatIntensity={0.8}
      floatingRange={[-0.1, 0.1]}
    >
      <group ref={groupRef} dispose={null}>
        <primitive object={scene} />
      </group>
    </Float>
  );
}

// Preload the model
useGLTF.preload("/models/sneaker.glb");
