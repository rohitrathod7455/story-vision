"use client";

import { motion } from 'framer-motion';
import { ScanLine } from 'lucide-react';

interface LoadingIndicatorProps {
  text: string;
}

export function LoadingIndicator({ text }: LoadingIndicatorProps) {
  return (
    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex flex-col items-center justify-center gap-4 z-10 rounded-xl">
      <div className="relative w-20 h-20">
        <motion.div
          className="absolute top-0 left-0 right-0 h-1 bg-accent"
          animate={{
            y: [0, 80, 0],
            opacity: [1, 0.5, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <ScanLine className="w-full h-full text-white/50" />
      </div>
      <p className="text-lg font-medium text-white tracking-widest animate-pulse">{text}</p>
    </div>
  );
}
