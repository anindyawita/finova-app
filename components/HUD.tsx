"use client";

import { motion } from "framer-motion";
import { User, Shield, Zap, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

interface HUDProps {
  studentName?: string;
  rank?: string;
  xp?: number;
  level?: number;
}

export function HUD({ studentName = "Siswa Baru", rank = "Novice", xp = 150, level = 1 }: HUDProps) {
  const router = useRouter();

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

      {/* Stats & Logout */}
      <div className="flex gap-2 sm:gap-4 items-center pointer-events-auto">
        <div className="glass-panel px-3 py-1.5 sm:px-4 sm:py-2 rounded-full flex items-center gap-1 sm:gap-2 border-accent/50 shadow-neon-gold">
          <Shield className="text-accent" size={14} />
          <span className="font-orbitron text-xs sm:text-sm font-bold text-accent">100%</span>
        </div>
        <div className="glass-panel px-3 py-1.5 sm:px-4 sm:py-2 rounded-full flex items-center gap-1 sm:gap-2 border-secondary/50 shadow-neon-purple mr-1 sm:mr-2">
          <Zap className="text-secondary" size={14} />
          <span className="font-orbitron text-xs sm:text-sm font-bold text-secondary">{xp} XP</span>
        </div>
        
        {/* Logout Button */}
        <button 
          onClick={() => router.push("/")}
          className="glass-panel p-2 rounded-full border-red-500/50 hover:border-red-500 hover:bg-red-500/10 text-red-400 hover:text-red-300 transition-all shadow-[0_0_10px_rgba(239,68,68,0.2)] hover:shadow-[0_0_15px_rgba(239,68,68,0.6)] cursor-pointer"
          title="Keluar"
        >
          <LogOut size={14} />
        </button>
      </div>
    </motion.div>
  );
}
