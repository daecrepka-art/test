"use client";

import { useProgress } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { COLOR_OPTIONS, useSneakerStore } from "@/store/useSneakerStore";

function Preloader() {
  const { progress } = useProgress();
  
  return (
    <AnimatePresence>
      {progress < 100 && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 flex items-center justify-center bg-stealth/90 z-50"
        >
          <div className="text-center">
            <motion.div
              className="w-24 h-24 border-4 border-magma/30 border-t-magma rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <p className="mt-4 text-white font-light tracking-widest text-sm">
              LOADING {Math.round(progress)}%
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface ColorSelectorProps {
  onColorSelect: (hex: string, name: string) => void;
  selectedColor: string;
}

function ColorSelector({ onColorSelect, selectedColor }: ColorSelectorProps) {
  return (
    <div className="flex gap-3">
      {COLOR_OPTIONS.map((color) => (
        <motion.button
          key={color.name}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onColorSelect(color.hex, color.name)}
          className={`w-12 h-12 rounded-full border-2 transition-all duration-300 ${
            selectedColor === color.hex
              ? "border-white scale-110 shadow-lg shadow-white/20"
              : "border-transparent hover:border-white/50"
          }`}
          style={{ backgroundColor: color.hex }}
          aria-label={`Select ${color.name} color`}
        />
      ))}
    </div>
  );
}

export default function Overlay() {
  const [isLoaded, setIsLoaded] = useState(false);
  const { color, selectedColorName, setColor } = useSneakerStore();
  
  useEffect(() => {
    setIsLoaded(true);
  }, []);
  
  // Dynamic background gradient based on selected color
  const getGradientForColor = (colorHex: string) => {
    const gradients: Record<string, string> = {
      "#FF4500": "from-orange-900/40 via-red-900/20 to-stealth",
      "#1B4332": "from-green-900/40 via-emerald-900/20 to-stealth",
      "#5A189A": "from-purple-900/40 via-violet-900/20 to-stealth",
      "#0F0F0F": "from-gray-900/40 via-slate-900/20 to-stealth",
    };
    return gradients[colorHex] || gradients["#FF4500"];
  };
  
  return (
    <>
      {/* Animated Background Gradient */}
      <motion.div
        className={`absolute inset-0 bg-gradient-to-br ${getGradientForColor(color)} transition-colors duration-700`}
        animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
        transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }}
        style={{ backgroundSize: "200% 200%" }}
      />
      
      {/* Main Content */}
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative z-10 w-full h-full flex flex-col"
      >
        {/* Header */}
        <header className="p-6 md:p-8 flex justify-between items-center">
          <motion.h1
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-2xl md:text-3xl font-bold text-white tracking-tight"
          >
            AERO<span className="text-magma">X</span>
          </motion.h1>
          
          <motion.nav
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="hidden md:flex gap-6 text-white/70 text-sm"
          >
            <a href="#" className="hover:text-white transition-colors">Products</a>
            <a href="#" className="hover:text-white transition-colors">Story</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </motion.nav>
        </header>
        
        {/* Desktop Layout - Floating Card Left */}
        <div className="hidden md:flex flex-1 items-center px-8 lg:px-16">
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
            className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 max-w-md shadow-2xl"
          >
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-magma font-semibold tracking-wider text-xs uppercase mb-2"
            >
              Limited Edition
            </motion.p>
            
            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight"
            >
              Step Into<br />the Future
            </motion.h2>
            
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-white/70 text-sm leading-relaxed mb-6"
            >
              Engineered for those who refuse to blend in. 
              Ultra-lightweight. Infinitely bold.
            </motion.p>
            
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="text-white">
                <p className="text-3xl font-bold">$249</p>
                <p className="text-xs text-white/50">Free shipping worldwide</p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.0 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-2 text-white/60 text-xs">
                <span className="w-2 h-2 bg-magma rounded-full" />
                <span>Carbon Fiber Plate</span>
              </div>
              <div className="flex items-center gap-2 text-white/60 text-xs">
                <span className="w-2 h-2 bg-magma rounded-full" />
                <span>Adaptive Cushioning</span>
              </div>
              <div className="flex items-center gap-2 text-white/60 text-xs">
                <span className="w-2 h-2 bg-magma rounded-full" />
                <span>Breathable Mesh Upper</span>
              </div>
            </motion.div>
            
            <motion.button
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full mt-8 bg-magma hover:bg-orange-600 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 shadow-lg shadow-magma/30"
            >
              Secure Your Pair
            </motion.button>
            
            {/* Color Selector */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="mt-6 pt-6 border-t border-white/10"
            >
              <p className="text-white/50 text-xs mb-3">Select Color: {selectedColorName}</p>
              <ColorSelector onColorSelect={setColor} selectedColor={color} />
            </motion.div>
          </motion.div>
        </div>
        
        {/* Mobile Bottom Sheet */}
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          transition={{ delay: 0.6, type: "spring", damping: 25 }}
          className="md:hidden absolute bottom-0 left-0 right-0 backdrop-blur-xl bg-stealth/90 border-t border-white/10 rounded-t-3xl p-6 pb-8 safe-area-pb"
        >
          <div className="w-12 h-1 bg-white/20 rounded-full mx-auto mb-4" />
          
          <p className="text-magma font-semibold tracking-wider text-xs uppercase mb-1">
            Limited Edition
          </p>
          
          <h2 className="text-3xl font-bold text-white mb-2">
            Step Into the Future
          </h2>
          
          <p className="text-white/60 text-xs mb-4">
            $249 — Free shipping worldwide
          </p>
          
          <div className="flex items-center justify-between mb-4">
            <ColorSelector onColorSelect={setColor} selectedColor={color} />
            <span className="text-white/50 text-xs">{selectedColorName}</span>
          </div>
          
          <button className="w-full bg-magma hover:bg-orange-600 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 shadow-lg shadow-magma/30">
            Secure Your Pair
          </button>
        </motion.div>
      </motion.main>
    </>
  );
}

export { Preloader };
