"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { HUD } from "@/components/HUD";
import { DialogBox } from "@/components/DialogBox";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldAlert, Crosshair, AlertTriangle } from "lucide-react";

export default function BossBattle() {
  const router = useRouter();
  
  const [stage, setStage] = useState<"dialog1" | "battle" | "dialog2">("dialog1");
  const [bossHp, setBossHp] = useState(100);
  const [playerHp, setPlayerHp] = useState(100);

  // HOTS Question Dummy
  const question = {
    text: "Ledger Prime mengirimkan tantangan kasus: 'Pembelian laptop seharga Rp 20.000.000 dicatat sebagai Beban Perlengkapan.' Bagaimana caramu memperbaiki kesalahan pencatatan ini?",
    options: [
      { id: "a", text: "Biarkan saja, karena laptop adalah perlengkapan." },
      { id: "b", text: "Debit Aset Peralatan Rp 20.000.000, Kredit Beban Perlengkapan Rp 20.000.000." },
      { id: "c", text: "Kredit Aset Peralatan Rp 20.000.000, Debit Beban Perlengkapan Rp 20.000.000." },
    ],
    correctId: "b"
  };

  const handleAttack = (id: string) => {
    if (id === question.correctId) {
      setBossHp(0);
      setStage("dialog2");
    } else {
      setPlayerHp(prev => Math.max(0, prev - 50));
      if (playerHp - 50 <= 0) {
        alert("Sistemmu kelebihan beban! Kembali ke markas.");
        router.push("/student/map");
      }
    }
  };

  return (
    <main className="min-h-screen bg-background relative flex flex-col justify-start pt-28 pb-20 px-4 overflow-y-auto">
      <HUD studentName="User 704" level={10} xp={1500} rank="Master Finova" />
      
      {/* Intense Red Glitchy Background */}
      <div className="absolute inset-0 bg-city bg-cover bg-center opacity-40 mix-blend-screen" />
      <div className="absolute inset-0 bg-red-900/40 mix-blend-color-burn" />
      <motion.div 
        animate={{ opacity: [0.3, 0.5, 0.3] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-500/20 via-transparent to-transparent pointer-events-none" 
      />

      <div className="relative z-10 w-full max-w-4xl mx-auto mt-20">
        
        {/* Boss HP Bar */}
        <div className="mb-12">
          <div className="flex justify-between items-end mb-2">
            <h2 className="text-3xl font-orbitron font-bold text-red-500 text-glow-red flex items-center gap-2">
              <AlertTriangle size={32} />
              Core Ledger Prime
            </h2>
            <span className="font-orbitron font-bold text-red-400">{bossHp}%</span>
          </div>
          <div className="w-full bg-black/60 h-4 rounded-full border border-red-500/50 p-0.5">
            <motion.div 
              className="h-full bg-red-500 rounded-full shadow-[0_0_15px_rgba(239,68,68,0.8)]"
              initial={{ width: "100%" }}
              animate={{ width: `${bossHp}%` }}
            />
          </div>
        </div>

        {/* Player HP Bar */}
        <div className="mb-10 sm:mb-20 max-w-md">
          <div className="flex justify-between items-end mb-2">
            <h3 className="text-lg sm:text-xl font-orbitron font-bold text-primary flex items-center gap-2">
              <ShieldAlert size={20} />
              Integritas Sistem (User)
            </h3>
            <span className="font-orbitron font-bold text-primary">{playerHp}%</span>
          </div>
          <div className="w-full bg-black/60 h-3 rounded-full border border-primary/50 p-0.5">
            <motion.div 
              className="h-full bg-primary rounded-full shadow-[0_0_15px_rgba(0,240,255,0.8)]"
              animate={{ width: `${playerHp}%` }}
            />
          </div>
        </div>

        {stage === "battle" && (
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="glass-panel p-4 sm:p-8 rounded-2xl border-t-4 border-red-500"
          >
            <h4 className="text-base sm:text-xl font-inter text-white mb-6 flex items-start gap-3">
              <Crosshair className="text-red-500 mt-1 flex-shrink-0" />
              {question.text}
            </h4>

            <div className="space-y-4">
              {question.options.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => handleAttack(opt.id)}
                  className="w-full text-left p-3 sm:p-4 rounded-xl border-2 border-white/10 bg-surface-light hover:border-primary/50 hover:bg-primary/20 transition-all font-inter text-sm sm:text-base"
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </motion.div>
        )}

      </div>

      <AnimatePresence>
        {stage === "dialog1" && (
          <DialogBox 
            speakerName="Ledger Prime"
            text="Siswa biasa... Beraninya kau menantang inti dari seluruh sistem pembukuan. Bersiaplah untuk keluar!"
            onNext={() => setStage("battle")}
          />
        )}
        {stage === "dialog2" && (
          <DialogBox 
            speakerName="ARVA"
            text="Luar biasa, User! Jurnal perbaikanmu berhasil mengatasi kesalahan Ledger Prime. Sistem pembukuan kota kini kembali seimbang. Kamu telah menyelamatkan Nexus Finova!"
            onNext={() => router.push("/student/reward")}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
