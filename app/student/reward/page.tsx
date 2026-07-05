"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Button } from "@/components/Button";
import { Star, ShieldCheck, Sword, Flame, Compass, Eye } from "lucide-react";
import confetti from "canvas-confetti";
import { useEffect } from "react";

export default function RewardPage() {
  const router = useRouter();

  useEffect(() => {
    // Fire confetti on load
    const duration = 4000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 6,
        angle: 60,
        spread: 60,
        origin: { x: 0, y: 0.8 },
        colors: ['#00F0FF', '#B24BF3', '#FFD166']
      });
      confetti({
        particleCount: 6,
        angle: 120,
        spread: 60,
        origin: { x: 1, y: 0.8 },
        colors: ['#00F0FF', '#B24BF3', '#FFD166']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  return (
    <main className="min-h-screen bg-[#0A0E27] relative flex flex-col items-center justify-start pt-40 pb-20 px-4 overflow-y-auto">
      
      {/* Background Static City & Glow */}
      <div className="absolute inset-0 bg-city bg-cover bg-center opacity-30 mix-blend-screen pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0E27]/80 via-transparent to-[#0A0E27] pointer-events-none" />

      {/* Cyberpunk Scanlines */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[size:100%_4px] pointer-events-none" />

      {/* Big radial back glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] max-w-[500px] max-h-[500px] bg-accent/25 rounded-full blur-[120px] pointer-events-none animate-pulse" />

      <motion.div 
        initial={{ scale: 0.8, opacity: 0, rotateY: 90 }}
        animate={{ scale: 1, opacity: 1, rotateY: 0 }}
        transition={{ type: "spring", damping: 15, stiffness: 80, delay: 0.2 }}
        style={{ perspective: 1200, transformStyle: "preserve-3d" }}
        className="glass-panel p-4 sm:p-8 md:p-10 rounded-3xl border-2 border-accent shadow-[0_0_60px_rgba(255,209,102,0.3)] text-center relative z-10 w-full max-w-xl mt-6"
      >
        {/* Hologram glowing frame decorations */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-accent" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-accent" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-accent" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-accent" />

        {/* 3D Floating & Rotating Weapon */}
        <div className="absolute -top-36 left-1/2 -translate-x-1/2 perspective-1000">
          <motion.div 
            animate={{ 
              rotateY: [0, 360],
              y: [0, -12, 0]
            }}
            transition={{ 
              rotateY: { repeat: Infinity, duration: 8, ease: "linear" },
              y: { repeat: Infinity, duration: 4, ease: "easeInOut" }
            }}
            style={{ transformStyle: "preserve-3d" }}
            className="w-44 h-44 flex items-center justify-center relative"
          >
            {/* Pulsing ring light */}
            <motion.div 
              animate={{ scale: [0.9, 1.2, 0.9], opacity: [0.3, 0.7, 0.3] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute inset-0 rounded-full border border-accent/60 blur-[2px]"
            />
            {/* Glowing Aura behind weapon */}
            <div className="absolute inset-4 bg-accent/30 blur-xl rounded-full" />
            <div className="bg-background/90 p-7 rounded-full border-4 border-accent shadow-neon-gold relative z-10">
              <Sword size={72} className="text-accent drop-shadow-[0_0_20px_rgba(255,209,102,1)]" />
            </div>
          </motion.div>
        </div>

        {/* Rarity Tag */}
        <div className="inline-block bg-accent text-background font-orbitron font-extrabold text-xs px-4 py-1 rounded-full uppercase tracking-widest mt-14 mb-4 shadow-[0_0_15px_rgba(255,209,102,0.8)]">
          ARTEFAK EPIK UNLOCK
        </div>

        <h1 className="text-3xl md:text-4xl font-orbitron font-extrabold text-accent text-glow-gold mb-2 tracking-wider">
          PEDANG LEDGER EMAS
        </h1>
        <p className="text-blue-100 text-sm font-inter mb-8 max-w-sm mx-auto font-light leading-relaxed">
          Senjata suci yang ditempa khusus untuk mendeteksi kesalahan pencatatan kas dan memperbaiki pembukuan di Nexus Finova.
        </p>

        {/* RPG Stat Dashboard */}
        <div className="bg-black/40 border border-white/5 rounded-2xl p-6 mb-8 text-left space-y-4">
          <h3 className="font-orbitron font-bold text-sm text-accent uppercase tracking-widest mb-2 border-b border-white/5 pb-2">
            Atribut Senjata
          </h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs font-inter text-blue-200 mb-1">
                <span className="flex items-center gap-1"><Flame size={12} className="text-accent" /> Kekuatan Analisa Kas</span>
                <span className="font-bold text-accent">95 / 100</span>
              </div>
              <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                <div className="bg-accent h-full rounded-full" style={{ width: "95%" }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs font-inter text-blue-200 mb-1">
                <span className="flex items-center gap-1"><Compass size={12} className="text-primary" /> Kecepatan Rekonsiliasi</span>
                <span className="font-bold text-primary">88 / 100</span>
              </div>
              <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                <div className="bg-primary h-full rounded-full" style={{ width: "88%" }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs font-inter text-blue-200 mb-1">
                <span className="flex items-center gap-1"><Eye size={12} className="text-secondary" /> Akurasi Buku Besar</span>
                <span className="font-bold text-secondary">99 / 100</span>
              </div>
              <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                <div className="bg-secondary h-full rounded-full" style={{ width: "99%" }} />
              </div>
            </div>
          </div>
        </div>

        {/* XP and Rank gain stats */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-surface-light p-4 rounded-xl border border-white/10">
            <Star className="text-secondary mx-auto mb-2" size={28} />
            <div className="text-2xl font-extrabold font-orbitron text-secondary">+500</div>
            <div className="text-xs text-blue-300 uppercase tracking-wider">EXP DIDAPAT</div>
          </div>
          <div className="bg-surface-light p-4 rounded-xl border border-white/10">
            <ShieldCheck className="text-primary mx-auto mb-2" size={28} />
            <div className="text-lg font-bold font-orbitron text-primary mt-1">Analis Junior</div>
            <div className="text-xs text-blue-300 uppercase tracking-wider">PANGKAT BARU</div>
          </div>
        </div>

        <Button onClick={() => router.push("/student/map")} className="w-full text-lg py-4 font-orbitron font-bold tracking-wider shadow-neon-gold">
          KEMBALI KE PETA OPERASI
        </Button>
      </motion.div>
    </main>
  );
}
