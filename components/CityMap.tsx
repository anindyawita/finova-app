"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Lock, Unlock, ShieldAlert } from "lucide-react";

interface MapNode {
  id: string;
  name: string;
  isLocked: boolean;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
}

const NODES: MapNode[] = [
  { id: "distrik-1", name: "Wilayah Kas Kecil", isLocked: false, x: 20, y: 70 },
  { id: "distrik-2", name: "Pusat Akuntansi", isLocked: true, x: 40, y: 55 },
  { id: "distrik-3", name: "Menara Pajak", isLocked: true, x: 65, y: 40 },
  { id: "boss-prime", name: "Core Ledger Prime", isLocked: true, x: 50, y: 20 },
];

export function CityMap() {
  const router = useRouter();

  // Coordinates for the trail dots between districts
  const trailDots = [
    { x: 27, y: 65 },
    { x: 33, y: 60 },
    { x: 48, y: 50 },
    { x: 57, y: 45 },
    { x: 60, y: 30 },
    { x: 55, y: 25 },
  ];

  return (
    <div className="relative w-full h-full min-h-screen overflow-hidden">
      
      {/* Full screen City Background specifically inside the map */}
      <div className="absolute inset-0 bg-city bg-cover bg-center opacity-70 mix-blend-screen pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E27] via-transparent to-[#0A0E27]/50 pointer-events-none" />

      {/* SVG Conduits (Neon paths connecting nodes) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <defs>
          <filter id="map-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Connector Path (Solid backing - Gold dashed style) */}
        <path 
          d="M 20% 70% C 30% 68%, 35% 62%, 40% 55% C 45% 48%, 55% 48%, 65% 40% C 60% 30%, 55% 25%, 50% 20%" 
          fill="none" 
          stroke="#FFD166" 
          strokeWidth="4" 
          strokeDasharray="8, 8"
          className="opacity-50"
        />

        {/* Neon glowing line */}
        <path 
          d="M 20% 70% C 30% 68%, 35% 62%, 40% 55% C 45% 48%, 55% 48%, 65% 40% C 60% 30%, 55% 25%, 50% 20%" 
          fill="none" 
          stroke="#FFD166" 
          strokeWidth="5" 
          strokeDasharray="12, 10" 
          filter="url(#map-glow)"
          className="opacity-80"
        >
          <animate 
            attributeName="stroke-dashoffset" 
            values="500;0" 
            dur="15s" 
            repeatCount="indefinite" 
          />
        </path>
      </svg>

      {/* Trail Dots (Jejak Bab) */}
      {trailDots.map((dot, idx) => (
        <motion.div
          key={`trail-${idx}`}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.8, scale: 1 }}
          transition={{ delay: idx * 0.1 }}
          style={{ left: `${dot.x}%`, top: `${dot.y}%` }}
          className="absolute -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-secondary shadow-[0_0_10px_#B24BF3] z-10 pointer-events-none"
        >
          <motion.div 
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ repeat: Infinity, duration: 2, delay: idx * 0.3 }}
            className="w-full h-full rounded-full bg-secondary/50"
          />
        </motion.div>
      ))}

      {/* District Interactive Nodes */}
      {NODES.map((node, idx) => {
        const isBoss = node.id.startsWith("boss");
        
        return (
          <motion.div
            key={node.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: idx * 0.2, type: "spring" }}
            style={{ 
              left: `${node.x}%`, 
              top: `${node.y}%`,
              transform: "translate(-50%, -50%)" // Let Framer Motion use this base style
            }}
            className="absolute z-20"
          >
            {/* Highly clickable button wrapper with scaling hover */}
            <button
              type="button"
              onClick={() => {
                if (!node.isLocked) {
                  if (isBoss) router.push(`/student/boss/${node.id}`);
                  else router.push(`/student/material/${node.id}`);
                }
              }}
              className="relative p-6 flex flex-col items-center justify-center cursor-pointer focus:outline-none group transition-all duration-100 hover:scale-125 active:scale-95"
            >
              {/* Extra large hidden click targets */}
              <div className="absolute inset-0 w-28 h-28 -m-2 rounded-full pointer-events-auto" />

              {/* Glowing Ping effect behind button */}
              {!node.isLocked && (
                <span className="absolute w-16 h-16 rounded-full bg-primary opacity-45 animate-ping pointer-events-none" />
              )}

              {/* The Button Node Icon */}
              <div className={`w-16 h-16 rounded-full border-4 flex items-center justify-center backdrop-blur-md transition-all duration-300 relative z-10
                ${node.isLocked 
                  ? 'bg-black/55 border-white/20 text-white/40 shadow-inner' 
                  : isBoss 
                    ? 'bg-secondary/40 border-secondary text-secondary shadow-[0_0_25px_rgba(178,75,243,0.7)] group-hover:bg-secondary/60'
                    : 'bg-primary/40 border-primary text-primary shadow-[0_0_25px_rgba(0,240,255,0.7)] group-hover:bg-primary/60'
                }`}
              >
                {node.isLocked ? (
                  <Lock size={28} />
                ) : isBoss ? (
                  <ShieldAlert size={32} className="animate-pulse" />
                ) : (
                  <Unlock size={28} />
                )}
              </div>

              {/* Interactive Futuristic Label */}
              <div className={`mt-3 px-4 py-1.5 rounded-lg border text-sm font-orbitron font-semibold tracking-wider transition-all whitespace-nowrap relative z-10
                ${node.isLocked 
                  ? 'bg-black/85 border-white/10 text-white/30' 
                  : isBoss
                    ? 'bg-secondary/20 border-secondary/50 text-white group-hover:border-secondary group-hover:shadow-[0_0_15px_rgba(178,75,243,0.5)]'
                    : 'bg-primary/20 border-primary/50 text-white group-hover:border-primary group-hover:shadow-[0_0_15px_rgba(0,240,255,0.5)]'
                }`}
              >
                {node.name}
              </div>
            </button>
          </motion.div>
        );
      })}
    </div>
  );
}
