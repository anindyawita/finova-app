"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Button } from "@/components/Button";
import { Shield, Brain, Swords, Sparkles, Terminal } from "lucide-react";

export default function Home() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [titleText, setTitleText] = useState("");
  const [activeTab, setActiveTab] = useState<"features" | "lore" | "system">("features");

  useEffect(() => {
    setMounted(true);
    
    // Typewriter effect for "FINOVA" - types once and stays
    const fullTitle = "FINOVA";
    let index = 0;
    let timer: NodeJS.Timeout;

    const type = () => {
      setTitleText(fullTitle.slice(0, index + 1));
      index++;
      if (index < fullTitle.length) {
        timer = setTimeout(type, 150);
      }
    };

    type();
    return () => clearTimeout(timer);
  }, []);

  if (!mounted) return null;

  return (
    <main className="relative min-h-[300vh] bg-[#0A0E27] overflow-x-hidden text-white font-sans">
      
      {/* 1. Gambar Kota Tetap & Jelas (Fixed Background, No Scroll Transform) */}
      <div className="fixed inset-0 z-0 w-full h-full bg-city bg-cover bg-center bg-no-repeat opacity-75 mix-blend-screen filter contrast-125 saturate-150 pointer-events-none" />
      
      {/* Darkened overlay for text contrast */}
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-[#0A0E27]/30 via-[#0A0E27]/70 to-[#0A0E27] pointer-events-none" />
      
      {/* Grid Scanlines Effect */}
      <div className="fixed inset-0 z-0 opacity-10 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,6px_100%] pointer-events-none" />

      {/* Content wrapper */}
      <div className="relative z-10">

        {/* SECTION 1: HERO */}
        <section 
          className="h-screen flex flex-col items-center justify-center text-center px-4 relative"
        >
          {/* Hologram Circle behind text (Moving/rotating element) */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
            className="absolute -z-10 w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] opacity-40 pointer-events-none flex items-center justify-center"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full stroke-primary fill-none stroke-[0.3]">
              <circle cx="50" cy="50" r="46" strokeDasharray="3, 3" />
              <circle cx="50" cy="50" r="42" strokeWidth="0.5" />
              <circle cx="50" cy="50" r="35" strokeDasharray="6, 6" />
              <circle cx="50" cy="50" r="28" strokeWidth="0.8" />
              <path d="M 50 1 L 50 8 M 50 92 L 50 99 M 1 50 L 8 50 M 92 50 L 99 50" strokeWidth="0.5" />
            </svg>
          </motion.div>

          {/* Floating Neon Particles */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <motion.div 
              animate={{ y: [-20, 20, -20], x: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="absolute top-1/4 left-1/4 w-3 h-3 bg-primary rounded-full blur-[4px] shadow-neon-cyan"
            />
            <motion.div 
              animate={{ y: [20, -20, 20], x: [10, -10, 10] }}
              transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
              className="absolute top-2/3 right-1/4 w-4 h-4 bg-secondary rounded-full blur-[6px] shadow-neon-purple"
            />
          </div>

          {/* Holographic Target Frame (Not a Box) */}
          <div className="relative p-6 flex flex-col items-center justify-center pointer-events-auto">
            {/* Sci-fi crosshair corner decorations instead of a rigid border box */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary/50" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary/50" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-primary/50" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary/50" />

            <div className="px-6 py-4">
              <h1 className="text-5xl sm:text-7xl md:text-9xl font-orbitron font-extrabold tracking-widest text-glow-cyan text-white select-none flex items-center justify-center">
                {titleText}
                <motion.span 
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                  className="inline-block w-1.5 h-8 sm:h-12 md:h-16 bg-primary ml-2"
                />
              </h1>
              <p className="text-blue-100 font-inter text-sm sm:text-lg md:text-2xl mt-4 max-w-2xl mx-auto tracking-widest uppercase opacity-80">
                Nexus Finova AI Core
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center mt-12">
                <Button size="lg" onClick={() => router.push("/auth/login?role=student")} className="px-8 py-3 text-lg sm:px-12 sm:py-4 sm:text-xl shadow-[0_0_30px_rgba(0,240,255,0.6)] animate-pulse-glow">
                  MASUK TERMINAL
                </Button>
                <Button size="lg" variant="secondary" onClick={() => router.push("/auth/login?role=teacher")} className="px-8 py-3 text-lg sm:px-12 sm:py-4 sm:text-xl shadow-[0_0_30px_rgba(178,75,243,0.6)]">
                  PORTAL GURU
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: WEB INFORMATION & SYSTEM DETAIL */}
        <section className="min-h-screen py-24 px-4 max-w-6xl mx-auto flex flex-col justify-center relative">
          
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-glow-cyan text-primary tracking-widest uppercase">
              Spesifikasi Sistem Finova
            </h2>
            <p className="text-blue-200 mt-4 max-w-2xl mx-auto text-lg font-light">
              Teknologi AI & Gamifikasi yang dirancang khusus untuk merekonstruksi pembelajaran akuntansi SMK.
            </p>
          </div>

          {/* Interactive Navigation Tabs */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-12">
            {(["features", "lore", "system"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-2 sm:px-6 sm:py-3 font-orbitron text-xs sm:text-sm tracking-wider border-b-2 transition-all uppercase ${
                  activeTab === tab
                    ? "border-primary text-primary text-glow-cyan bg-primary/5"
                    : "border-white/10 text-white/50 hover:text-white"
                }`}
              >
                {tab === "features" ? "Fitur Utama" : tab === "lore" ? "Latar Dunia" : "Alur Belajar"}
              </button>
            ))}
          </div>

          {/* Tab Contents with Glassmorphism and Hover Glow */}
          <div className="min-h-[400px]">
            {activeTab === "features" && (
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-8"
              >
                {/* Feature 1 */}
                <div className="glass-panel p-8 rounded-2xl border border-white/10 hover:border-primary/50 hover:shadow-neon-cyan transition-all duration-500 group">
                  <div className="text-primary mb-6 group-hover:scale-110 transition-transform">
                    <Brain size={48} />
                  </div>
                  <h3 className="text-2xl font-orbitron font-bold mb-4">AI RAG Engine</h3>
                  <p className="text-blue-200 font-light leading-relaxed">
                    Sistem dapat membaca dokumen PDF materi akuntansi guru dan secara instan meraciknya menjadi kuis, penjelasan, dan tantangan kasus.
                  </p>
                </div>

                {/* Feature 2 */}
                <div className="glass-panel p-8 rounded-2xl border border-white/10 hover:border-secondary/50 hover:shadow-neon-purple transition-all duration-500 group">
                  <div className="text-secondary mb-6 group-hover:scale-110 transition-transform">
                    <Swords size={48} />
                  </div>
                  <h3 className="text-2xl font-orbitron font-bold mb-4">Pertarungan HOTS</h3>
                  <p className="text-blue-200 font-light leading-relaxed">
                    Hadapi bos Ledger Prime di akhir modul dengan studi kasus akuntansi nyata. Membantu berpikir kritis untuk menyelesaikan distorsi pembukuan.
                  </p>
                </div>

                {/* Feature 3 */}
                <div className="glass-panel p-8 rounded-2xl border border-white/10 hover:border-accent/50 hover:shadow-neon-gold transition-all duration-500 group">
                  <div className="text-accent mb-6 group-hover:scale-110 transition-transform">
                    <Sparkles size={48} />
                  </div>
                  <h3 className="text-2xl font-orbitron font-bold mb-4">RPG Progression</h3>
                  <p className="text-blue-200 font-light leading-relaxed">
                    Dapatkan XP, naiki peringkat dari Novice hingga Master Finova, dan kumpulkan Item/Senjata unik di setiap petualangan.
                  </p>
                </div>
              </motion.div>
            )}

            {activeTab === "lore" && (
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-panel p-8 md:p-12 rounded-3xl border border-white/10 relative overflow-hidden"
              >
                <div className="absolute top-4 right-6 text-primary/10">
                  <Terminal size={120} />
                </div>
                <h3 className="text-3xl font-orbitron font-bold text-secondary mb-6 text-glow-purple uppercase tracking-wider">
                  Sandi Distorsi: Ledger Prime
                </h3>
                <p className="text-xl font-light leading-relaxed text-blue-100 max-w-4xl">
                  Nexus Finova adalah metropolis digital yang aman sampai Distorsi Ledger melanda. Anomali ini menghancurkan jurnal akuntansi, memalsukan neraca kas, dan memicu kekacauan finansial. AI guide ARVA merekrut siswa SMK sebagai User pilihan untuk mengkalibrasi ulang sistem per kas dengan memahami Petty Cash, Akuntansi Keuangan, dan Perpajakan.
                </p>
              </motion.div>
            )}

            {activeTab === "system" && (
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center"
              >
                {[
                  { step: "01", title: "Masuk Kelas", desc: "Siswa bergabung melalui kode kelas dari Guru." },
                  { step: "02", title: "Studi Materi", desc: "Membaca penjelasan dari ARVA lewat Hologram Card." },
                  { step: "03", title: "Pertempuran Data", desc: "Menjawab kuis reguler untuk mengembalikan integritas." },
                  { step: "04", title: "Eliminasi Bos", desc: "Mengalahkan Ledger Prime dengan jurnal penyesuaian." }
                ].map((item, idx) => (
                  <div key={idx} className="glass-panel p-6 rounded-2xl border border-white/5 relative">
                    <span className="text-5xl font-orbitron font-extrabold text-white/10 absolute top-4 left-4">
                      {item.step}
                    </span>
                    <div className="relative z-10 pt-8">
                      <h4 className="text-xl font-orbitron font-bold text-primary mb-3">{item.title}</h4>
                      <p className="text-sm text-blue-200 font-light leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </div>
        </section>

        {/* SECTION 3: CALL TO ACTION */}
        <section className="h-screen flex flex-col items-center justify-center px-4 relative">
          <div className="absolute inset-0 bg-[#0A0E27]/80 backdrop-blur-sm -z-10" />
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl"
          >
            <Shield size={64} className="text-primary mx-auto mb-6 drop-shadow-[0_0_15px_rgba(0,240,255,0.8)]" />
            <h2 className="text-4xl md:text-6xl font-orbitron font-bold text-white mb-6 text-glow-cyan tracking-wider">
              Mulailah Kalibrasi Sekarang
            </h2>
            <p className="text-lg md:text-xl font-light text-blue-200 mb-12">
              Sistem telah siap menerima transmisi Anda. Masuk sebagai siswa atau kelola ruang kelas sebagai guru sekarang juga.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={() => router.push("/auth/login?role=student")} className="px-12 py-4">
                Daftar Akun User
              </Button>
              <Button size="lg" variant="ghost" onClick={() => router.push("/auth/login?role=teacher")} className="px-12 py-4 text-white hover:text-primary">
                Akses Dashboard Guru
              </Button>
            </div>
          </motion.div>
        </section>

      </div>
    </main>
  );
}
