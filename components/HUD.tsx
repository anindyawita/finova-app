"use client";

import { motion } from "framer-motion";
import { User, Shield, Zap } from "lucide-react";

interface HUDProps {
  studentName?: string;
  rank?: string;
  xp?: number;
  level?: number;
}

export function HUD({ studentName = "Siswa Baru", rank = "Novice", xp = 150, level = 1 }: HUDProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-0 left-0 w-full p-3 sm:p-4 z-40 flex justify-between items-start pointer-events-none"
    >
      {/* Player Profile */}
      <div className="glass-panel-glow px-3 py-1.5 sm:px-4 sm:py-2 rounded-full flex items-center gap-2 sm:gap-4 pointer-events-auto">
        <div className="bg-primary/20 p-1.5 sm:p-2 rounded-full border border-primary shadow-neon-cyan">
          <User className="text-primary" size={16} />
        </div>
        <div>
          <h3 className="font-orbitron font-bold text-xs sm:text-sm text-white text-glow-cyan">{studentName}</h3>
          <p className="text-[10px] sm:text-xs text-blue-300 font-inter">{rank} • Lv. {level}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="flex gap-2 sm:gap-4 pointer-events-auto">
        <div className="glass-panel px-3 py-1.5 sm:px-4 sm:py-2 rounded-full flex items-center gap-1 sm:gap-2 border-accent/50 shadow-neon-gold">
          <Shield className="text-accent" size={14} />
          <span className="font-orbitron text-xs sm:text-sm font-bold text-accent">100%</span>
        </div>
        <div className="glass-panel px-3 py-1.5 sm:px-4 sm:py-2 rounded-full flex items-center gap-1 sm:gap-2 border-secondary/50 shadow-neon-purple">
          <Zap className="text-secondary" size={14} />
          <span className="font-orbitron text-xs sm:text-sm font-bold text-secondary">{xp} XP</span>
        </div>
      </div>
    </motion.div>
  );
}
