"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, Suspense } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/Button";

function LoginContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const role = searchParams.get("role") || "student";
  
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const isTeacher = role === "teacher";

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Dummy login logic
    if (isTeacher) {
      router.push("/teacher/dashboard");
    } else {
      router.push("/student/map");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background bg-city bg-cover bg-center bg-no-repeat relative px-4">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className={`relative z-10 glass-panel p-6 sm:p-8 rounded-2xl w-full max-w-md border-t-4 ${isTeacher ? 'border-accent shadow-neon-gold' : 'border-primary shadow-neon-cyan'}`}
      >
        <div className="text-center mb-8">
          <h1 className={`text-3xl font-orbitron font-bold mb-2 ${isTeacher ? 'text-accent text-glow-gold' : 'text-primary text-glow-cyan'}`}>
            {isTeacher ? "Akses Komando Guru" : "Terminal User"}
          </h1>
          <p className="text-blue-200 font-inter text-sm">
            Silakan identifikasi diri Anda untuk masuk ke Nexus Finova
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-inter text-blue-100 mb-2">Nama Pengguna</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-surface-light border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-inter"
              placeholder="Masukkan ID Anda"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-inter text-blue-100 mb-2">Kata Sandi Sistem</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-surface-light border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-inter"
              placeholder="••••••••"
              required
            />
          </div>

          <Button type="submit" className="w-full" variant={isTeacher ? "accent" : "primary"}>
            Inisiasi Koneksi
          </Button>
        </form>
      </motion.div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background text-white flex items-center justify-center font-orbitron">Memuat Terminal...</div>}>
      <LoginContent />
    </Suspense>
  );
}
