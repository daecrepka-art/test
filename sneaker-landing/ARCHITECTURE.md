# 🏗️ Sneaker Landing Architecture

```
sneaker-landing/
├── app/
│   ├── globals.css          # Global styles + Tailwind
│   ├── layout.tsx           # Root layout with providers
│   └── page.tsx             # Main landing page
├── components/
│   ├── Scene.tsx            # R3F Canvas, Suspense, Lights
│   ├── SneakerModel.tsx     # GLTF model with color interpolation
│   └── Overlay.tsx          # HTML UI (Glassmorphism, Framer Motion)
├── store/
│   └── useSneakerStore.ts   # Zustand state management
├── public/
│   └── models/
│       └── sneaker.glb      # 3D model placeholder
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## Key Features:
- **Zero Re-render Color Interpolation**: maath/easing.dampC in useFrame
- **Material Cloning**: Prevents GLTF cache mutation
- **Transient Updates**: Zustand getState() for 60FPS animations
- **Adaptive DPR**: PerformanceMonitor auto-scales pixel ratio
- **Apple-style Copywriting**: Minimal, bold, conversion-focused
