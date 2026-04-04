# 🚀 Setup Instructions

## Prerequisites
- Node.js 18.17+ 
- npm or yarn

## Installation

```bash
cd sneaker-landing
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Build for Production

```bash
npm run build
npm start
```

## Adding Your 3D Model

1. Place your `sneaker.glb` file in `public/models/`
2. The model will be auto-loaded and materials will be searched in this order:
   - Material name containing "upper"
   - Material name containing "main"  
   - First `MeshStandardMaterial` found

## Color Configuration

Edit `store/useSneakerStore.ts` to customize colors:

```typescript
export const COLOR_OPTIONS: ColorOption[] = [
  { name: 'Magma', hex: '#FF4500', label: 'Heat' },
  { name: 'Forest', hex: '#1B4332', label: 'Nature' },
  { name: 'Royal', hex: '#5A189A', label: 'Power' },
  { name: 'Stealth', hex: '#0F0F0F', label: 'Shadow' },
];
```

## Performance Tips

- Use compressed GLTF (`.glb`) with Draco compression
- Keep texture sizes under 2048x2048
- Test on mobile devices with `PerformanceMonitor`
