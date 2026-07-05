"use client";

import { useState } from "react";
import { HUD } from "@/components/HUD";
import { CityMap } from "@/components/CityMap";
import { DialogBox } from "@/components/DialogBox";
import { AnimatePresence, motion } from "framer-motion";

export default function StudentMap() {
  const [dialogStage, setDialogStage] = useState(0);

  const dialogs = [
    "Selamat datang di Nexus Finova. Aku ARVA, pemandu digitalmu di kota ini, User.",
    "Peta di hadapanmu menunjukkan wilayah-wilayah yang mengalami kerusakan pembukuan. Tugasmu adalah memperbaiki data di setiap wilayah.",
    "Wilayah pertama, Kas Kecil, sudah terbuka. Selesaikan materi dan kuisnya untuk membuka wilayah berikutnya. Semoga berhasil, User."
  ];

  const handleNextDialog = () => {
    if (dialogStage < dialogs.length - 1) {
      setDialogStage(prev => prev + 1);
    } else {
      setDialogStage(-1); // End dialog
    }
  };

  return (
    <main className="min-h-screen bg-[#0A0E27] relative overflow-hidden flex flex-col">
      {/* HUD on top (z-40) */}
      <HUD studentName="User 704" level={1} xp={0} rank="Novice" />
      
      {/* Grid Tech Effect on top of bg, behind nodes */}
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#00F0FF_1px,transparent_1px)] [background-size:30px_30px] pointer-events-none z-0" />

      {/* Full-screen City Map layout (Scrollable horizontally on mobile to preserve layout) */}
      <div className="absolute inset-0 z-0 w-full h-full overflow-x-auto select-none">
        <div className="w-full h-full min-w-[800px] md:min-w-0 relative">
          <CityMap />
        </div>
      </div>

      {/* Dark overlay to focus on ARVA's dialog */}
      <AnimatePresence>
        {dialogStage >= 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 bg-black/75 backdrop-blur-[3px] z-30 pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* Floating Header */}
      <div className="relative z-10 w-full flex justify-center pt-20 sm:pt-24 pointer-events-none px-4">
        <div className="text-center bg-black/50 backdrop-blur-md px-4 py-2.5 sm:px-8 sm:py-3 rounded-2xl border border-primary/20 pointer-events-auto shadow-neon-cyan max-w-sm sm:max-w-none">
          <h1 className="text-xl sm:text-3xl md:text-4xl font-orbitron font-extrabold text-primary text-glow-cyan tracking-wider">
            Peta Operasi Finova
          </h1>
          <p className="text-[11px] sm:text-sm text-blue-200 mt-1 font-inter">
            Pilih wilayah untuk memperbaiki kesalahan pembukuan kota
          </p>
        </div>
      </div>

      {/* Narrative AI assistant dialogue */}
      <AnimatePresence>
        {dialogStage >= 0 && (
          <DialogBox 
            text={dialogs[dialogStage]} 
            onNext={handleNextDialog}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
