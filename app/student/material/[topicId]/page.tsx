"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { HUD } from "@/components/HUD";
import { DialogBox } from "@/components/DialogBox";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/Button";
import { BookOpen, HelpCircle, GitCommit, FileText } from "lucide-react";

export default function MaterialPage() {
  const router = useRouter();
  const params = useParams();
  const topicId = params.topicId as string;

  const [dialogStage, setDialogStage] = useState(0);

  const dialogs = [
    "Memuat arsip data... Proses dekripsi berhasil. Selamat datang di pusat arsip materi, User.",
    "Sebelum kita memperbaiki kerusakan data di wilayah ini, kamu harus memahami dasar dari Kas Kecil (Petty Cash).",
    "Kas kecil adalah dana tunai yang disediakan perusahaan untuk membayar pengeluaran-pengeluaran yang nominalnya relatif kecil dan rutin.",
    "Contoh penggunaannya: membeli materai, membayar biaya parkir, atau membeli konsumsi rapat dadakan. Tidak efisien jika menggunakan cek atau transfer bank untuk nominal ini.",
    "Sistem pencatatan kas kecil umumnya dibagi dua: Metode Imprest (Dana Tetap) dan Fluktuasi (Dana Berubah). Ingat baik-baik, ini akan diuji di pertempuran berikutnya.",
    "Apakah kamu sudah siap untuk memperbaiki sistem di wilayah ini?"
  ];

  const handleNextDialog = () => {
    if (dialogStage < dialogs.length - 1) {
      setDialogStage(prev => prev + 1);
    } else {
      setDialogStage(-1); // Transition to the Summary Blackboard
    }
  };

  const isDialogDone = dialogStage === -1;

  return (
    <main className="min-h-screen bg-[#0A0E27] relative overflow-y-auto flex flex-col justify-start pt-24 pb-32 px-4">
      <HUD studentName="User 704" level={1} xp={0} rank="Novice" />
      
      {/* Background stays static & city looks clear */}
      <div className="absolute inset-0 bg-city bg-cover bg-center opacity-40 mix-blend-screen pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/60 to-background/90 pointer-events-none" />
      
      {/* Hexagon tech grid overlay */}
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#00F0FF_1px,transparent_1px)] [background-size:25px_25px] pointer-events-none" />

      {/* Conditionally render the Summary (Peta Konsep) ONLY after ARVA is done speaking */}
      <div className="relative z-10 w-full max-w-5xl mx-auto mt-8 flex flex-col items-center justify-center min-h-[50vh]">
        <AnimatePresence mode="wait">
          {isDialogDone ? (
            <motion.div 
              key="concept-map-panel"
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -30 }}
              transition={{ duration: 0.6, type: "spring" }}
              className="w-full glass-panel p-8 md:p-10 rounded-3xl border-2 border-primary/40 shadow-neon-cyan bg-background/95 relative"
            >
              {/* Sci-Fi Corner decorations */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-primary" />
              <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-primary" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-primary" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-primary" />

              <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-6">
                <div className="bg-primary/20 p-3 rounded-xl border border-primary text-primary shadow-[0_0_15px_rgba(0,240,255,0.5)]">
                  <BookOpen size={36} />
                </div>
                <div>
                  <h1 className="text-3xl font-orbitron font-extrabold text-white tracking-widest text-glow-cyan">PETA KONSEP KAS KECIL</h1>
                  <p className="text-primary font-inter font-semibold tracking-widest uppercase text-sm">Wilayah Kas Kecil ({topicId})</p>
                </div>
              </div>

              {/* Graphical Peta Konsep Layout */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative mt-10">
                {/* Node 1: Definisi */}
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-primary/5 p-6 rounded-2xl border border-primary/20 hover:border-primary/50 transition-all duration-300 relative"
                >
                  <div className="flex items-center gap-3 mb-4 text-primary">
                    <FileText size={24} />
                    <h3 className="text-lg font-orbitron font-bold tracking-wider">1. DEFINISI & TUJUAN</h3>
                  </div>
                  <p className="text-blue-100 font-inter text-sm leading-relaxed font-light">
                    Dana khusus perusahaan yang dibentuk untuk mendanai pengeluaran operasional sehari-hari yang bernominal relatif kecil, seperti materai, konsumsi rapat, atau parkir kurir.
                  </p>
                </motion.div>

                {/* Node 2: Metode Imprest */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-secondary/5 p-6 rounded-2xl border border-secondary/20 hover:border-secondary/50 transition-all duration-300 relative"
                >
                  <div className="flex items-center gap-3 mb-4 text-secondary">
                    <GitCommit size={24} />
                    <h3 className="text-lg font-orbitron font-bold tracking-wider">2. METODE IMPREST</h3>
                  </div>
                  <p className="text-blue-100 font-inter text-sm leading-relaxed font-light">
                    <strong>Sistem Dana Tetap:</strong> Saldo rekening kas kecil selalu bernilai tetap. Pencatatan transaksi baru dibukukan secara resmi pada saat pengisian kembali sebesar kas yang terpakai.
                  </p>
                </motion.div>

                {/* Node 3: Metode Fluktuasi */}
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 }}
                  className="bg-accent/5 p-6 rounded-2xl border border-accent/20 hover:border-accent/50 transition-all duration-300 relative"
                >
                  <div className="flex items-center gap-3 mb-4 text-accent">
                    <HelpCircle size={24} />
                    <h3 className="text-lg font-orbitron font-bold tracking-wider">3. METODE FLUKTUASI</h3>
                  </div>
                  <p className="text-blue-100 font-inter text-sm leading-relaxed font-light">
                    <strong>Sistem Dana Berubah:</strong> Saldo akun kas kecil berfluktuasi naik-turun. Setiap pengeluaran langsung dijurnal seketika pada saat transaksi kas kecil terjadi.
                  </p>
                </motion.div>
              </div>

              {/* Proceed Button */}
              <div className="flex flex-col items-center gap-6 mt-12 pt-6 border-t border-white/5">
                <Button size="lg" onClick={() => router.push(`/student/quiz/${topicId}`)} className="px-16 py-5 text-xl font-orbitron font-bold tracking-widest shadow-[0_0_30px_rgba(0,240,255,0.5)] hover:shadow-[0_0_45px_rgba(0,240,255,0.8)] animate-pulse-glow">
                  MULAI PERTEMPURAN DATA
                </Button>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* ARVA dialog bubble shown in the beginning */}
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
