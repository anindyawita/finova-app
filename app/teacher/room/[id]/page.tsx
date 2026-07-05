"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/Button";
import { ArrowLeft, UploadCloud, Copy, FileText, CheckCircle2 } from "lucide-react";

interface Room {
  id: string;
  name: string;
  topic: string;
  studentCount: number;
}

export default function RoomDetail() {
  const params = useParams();
  const router = useRouter();
  const roomId = params.id as string;
  
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadedFiles, setUploadedFiles] = useState<{name: string, status: string}[]>([]);
  const [copied, setCopied] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(false);

  const [roomName, setRoomName] = useState("Ruang Kelas Baru");
  const [roomTopic, setRoomTopic] = useState("Topik Belum Ditentukan");
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState("");
  const [editTopic, setEditTopic] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedName = localStorage.getItem(`room-name-${roomId}`);
      const savedTopic = localStorage.getItem(`room-topic-${roomId}`);
      
      if (savedName) {
        setRoomName(savedName);
      } else {
        const defaultName = roomId === "rm-1" ? "Dasar Kas Kecil" : roomId === "rm-2" ? "Laporan Laba Rugi" : "Ruang Kelas Baru";
        setRoomName(defaultName);
      }

      if (savedTopic) {
        setRoomTopic(savedTopic);
      } else {
        const defaultTopic = roomId === "rm-1" ? "Kas Kecil" : roomId === "rm-2" ? "Laporan Keuangan" : "Topik Belum Ditentukan";
        setRoomTopic(defaultTopic);
      }
    }
  }, [roomId]);

  const handleSaveDetails = () => {
    setRoomName(editName);
    setRoomTopic(editTopic);
    localStorage.setItem(`room-name-${roomId}`, editName);
    localStorage.setItem(`room-topic-${roomId}`, editTopic);
    setIsEditing(false);

    // Also update this room in the rooms list so the dashboard stays in sync
    const savedRoomsList = localStorage.getItem("teacher-rooms-list");
    if (savedRoomsList) {
      const baseRooms = JSON.parse(savedRoomsList);
      const updatedRooms = baseRooms.map((room: Room) => {
        if (room.id === roomId) {
          return {
            ...room,
            name: editName,
            topic: editTopic
          };
        }
        return room;
      });
      localStorage.setItem("teacher-rooms-list", JSON.stringify(updatedRooms));
    }
  };

  const inviteLink = `https://finova.app/student/join/${roomId}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(inviteLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setIsUploading(true);
      setUploadProgress(0);
      
      // Simulate upload and processing (RAG processing)
      const interval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsUploading(false);
            setUploadedFiles([...uploadedFiles, { name: file.name, status: 'Siap' }]);
            return 100;
          }
          return prev + 10;
        });
      }, 500);
    }
  };

  return (
    <div className="min-h-screen bg-background text-white p-4 sm:p-8 font-inter">
      <Button variant="ghost" onClick={() => router.back()} className="mb-6">
        <ArrowLeft className="mr-2" size={18} /> Kembali ke Dashboard
      </Button>

      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Room Info & Invite */}
        <div className="lg:col-span-1 space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-panel p-6 rounded-xl border-t-4 border-accent"
          >
            {isEditing ? (
              <div className="space-y-4 mb-4 bg-black/40 p-4 rounded-lg border border-accent/20">
                <div>
                  <label className="text-[10px] text-accent uppercase tracking-widest font-orbitron block mb-1 font-bold">Judul / Nama Ruang</label>
                  <input 
                    type="text" 
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="bg-background/90 text-white px-3 py-2 rounded border border-accent/30 w-full focus:border-accent outline-none font-orbitron text-sm"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-primary uppercase tracking-widest font-orbitron block mb-1 font-bold">Materi / Topik</label>
                  <input 
                    type="text" 
                    value={editTopic}
                    onChange={(e) => setEditTopic(e.target.value)}
                    className="bg-background/90 text-white px-3 py-2 rounded border border-primary/30 w-full focus:border-primary outline-none font-inter text-sm"
                  />
                </div>
                <div className="flex gap-2 justify-end pt-1">
                  <Button size="sm" variant="ghost" onClick={() => setIsEditing(false)}>Batal</Button>
                  <Button size="sm" variant="accent" onClick={handleSaveDetails}>Simpan</Button>
                </div>
              </div>
            ) : (
              <div className="relative group mb-6 bg-black/20 p-4 rounded-lg border border-white/5">
                <h1 className="text-2xl font-orbitron font-extrabold text-accent text-glow-gold tracking-wide leading-tight">{roomName}</h1>
                <p className="text-sm text-blue-200 mt-1 mb-2">Materi: <span className="font-semibold text-white">{roomTopic}</span></p>
                <p className="text-xs text-blue-300">ID Ruang: {roomId}</p>
                <button 
                  onClick={() => {
                    setEditName(roomName);
                    setEditTopic(roomTopic);
                    setIsEditing(true);
                  }}
                  className="mt-3 text-xs bg-accent/20 text-accent px-3 py-1.5 rounded-lg border border-accent/30 hover:bg-accent/40 transition-all font-orbitron font-semibold tracking-wider"
                >
                  UBAH JUDUL
                </button>
              </div>
            )}
            
            <div className="bg-surface-light p-4 rounded-lg mb-4">
              <label className="text-xs text-blue-300 uppercase tracking-wider mb-2 block">Tautan Undangan</label>
              <div className="flex items-center gap-2">
                <input 
                  type="text" 
                  readOnly 
                  value={inviteLink}
                  className="bg-black/40 text-sm text-blue-100 p-2 rounded w-full outline-none"
                />
                <button onClick={handleCopy} className="p-2 bg-accent/20 text-accent rounded hover:bg-accent/40 transition">
                  {copied ? <CheckCircle2 size={18} /> : <Copy size={18} />}
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Materials & Upload */}
        <div className="lg:col-span-2 space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-panel p-6 rounded-xl border border-white/10"
          >
            <h2 className="text-xl font-orbitron mb-4">Materi Pembelajaran (PDF)</h2>
            <p className="text-sm text-blue-200 mb-6">
              Unggah materi akuntansi di sini. Sistem AI kami akan memprosesnya (RAG) untuk membuat kuis dan bahan ujian di distrik ini.
            </p>

            {/* Upload Area */}
            <div className="border-2 border-dashed border-accent/40 rounded-xl p-8 text-center bg-accent/5 hover:bg-accent/10 transition-colors relative">
              <input 
                type="file" 
                accept=".pdf"
                onChange={handleUpload}
                disabled={isUploading}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
              />
              <div className="flex flex-col items-center justify-center pointer-events-none">
                <UploadCloud size={48} className="text-accent mb-4" />
                <p className="font-bold text-lg text-white mb-2">Klik atau Seret File PDF</p>
                <p className="text-sm text-blue-300">Maks. 10MB per file</p>
              </div>
            </div>

            {/* Upload Progress */}
            {isUploading && (
              <div className="mt-6 bg-surface-light p-4 rounded-lg">
                <div className="flex justify-between text-sm mb-2">
                  <span>Memproses dengan AI (RAG)...</span>
                  <span>{uploadProgress}%</span>
                </div>
                <div className="w-full bg-black/50 h-2 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-accent"
                    initial={{ width: 0 }}
                    animate={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            )}

            {/* File List */}
            {uploadedFiles.length > 0 && (
              <div className="mt-8 space-y-3">
                <h3 className="text-sm font-bold text-blue-200 uppercase tracking-wider mb-4">File Tersimpan</h3>
                {uploadedFiles.map((file, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-surface-light p-4 rounded-lg border border-white/5">
                    <div className="flex items-center gap-3">
                      <FileText className="text-accent" />
                      <span className="font-medium text-sm">{file.name}</span>
                    </div>
                    <span className="text-xs bg-green-500/20 text-green-400 px-3 py-1 rounded-full border border-green-500/30">
                      {file.status}
                    </span>
                  </div>
                ))}

                {/* Button to toggle analysis */}
                {!isUploading && (
                  <div className="pt-4">
                    <Button 
                      type="button"
                      onClick={() => setShowAnalysis(!showAnalysis)}
                      className="w-full py-3 shadow-[0_0_20px_rgba(0,240,255,0.3)] font-orbitron text-sm tracking-wider"
                    >
                      {showAnalysis ? "SEMBUNYIKAN ANALISIS" : "LIHAT ANALISIS PERFORMA"}
                    </Button>
                  </div>
                )}
              </div>
            )}

          </motion.div>
        </div>

      </div>

      {/* Student Analytics Panel */}
      <AnimatePresence>
        {uploadedFiles.length > 0 && showAnalysis && (
          <motion.div 
            initial={{ opacity: 0, y: 30, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: 30, height: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-5xl mx-auto mt-10"
          >
            <div className="glass-panel p-8 rounded-xl border border-white/10">
              <h2 className="text-xl font-orbitron text-primary mb-6 flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-primary animate-pulse" />
                Laporan Analisis Performa & Akses Siswa
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {/* Stat 1: Total Access */}
                <div className="bg-surface-light p-5 rounded-lg border border-white/5">
                  <span className="text-xs text-blue-300 uppercase tracking-widest">Siswa Mengakses</span>
                  <div className="text-3xl font-orbitron font-extrabold text-white mt-1">28 / 32</div>
                  <p className="text-xs text-blue-200 mt-2">87.5% siswa telah mencoba materi</p>
                </div>

                {/* Stat 2: Average Score */}
                <div className="bg-surface-light p-5 rounded-lg border border-white/5">
                  <span className="text-xs text-blue-300 uppercase tracking-widest">Rata-rata Nilai Ujian</span>
                  <div className="text-3xl font-orbitron font-extrabold text-accent mt-1">82.4</div>
                  <p className="text-xs text-blue-200 mt-2">Predikat rata-rata: Baik</p>
                </div>

                {/* Stat 3: Primary Struggle Topic */}
                <div className="bg-surface-light p-5 rounded-lg border border-white/5">
                  <span className="text-xs text-blue-300 uppercase tracking-widest">Kesalahan Utama Siswa</span>
                  <div className="text-md font-bold text-red-400 mt-2 truncate">Jurnal Imprest vs Fluktuasi</div>
                  <p className="text-xs text-blue-200 mt-2 font-inter">Menyumbang 65% kegagalan kasus</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left: AI Insight Analysis */}
                <div className="bg-black/40 p-6 rounded-xl border border-white/5 space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-accent border-b border-white/5 pb-2">
                    Rekomendasi Analisis AI
                  </h3>
                  <div className="text-sm text-blue-100 space-y-3 leading-relaxed">
                    <p>
                      1. <span className="text-accent font-semibold">Jurnal Imprest</span>: Siswa kebanyakan lupa bahwa pada metode Imprest, pengeluaran kas kecil tidak langsung dijurnal, melainkan baru dicatat saat pengisian kembali.
                    </p>
                    <p>
                      2. <span className="text-accent font-semibold">Rekomendasi Tindakan</span>: Buat latihan perbandingan jurnal antara metode Imprest dan Fluktuasi agar siswa lebih teliti.
                    </p>
                  </div>
                </div>

                {/* Right: Student Marks Table */}
                <div className="bg-black/40 p-6 rounded-xl border border-white/5">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-primary border-b border-white/5 pb-2 mb-4">
                    Daftar Nilai Siswa
                  </h3>
                  <div className="max-h-48 overflow-y-auto space-y-3 pr-2 scrollbar-thin">
                    {[
                      { name: "Ahmad Fauzi", score: 95, rank: "Sangat Baik", status: "Selesai" },
                      { name: "Budi Santoso", score: 55, rank: "Perlu Bimbingan", status: "Remidi" },
                      { name: "Citra Lestari", score: 88, rank: "Sangat Baik", status: "Selesai" },
                      { name: "Dina Maria", score: 70, rank: "Cukup Baik", status: "Selesai" },
                      { name: "Eko Prasetyo", score: 90, rank: "Sangat Baik", status: "Selesai" },
                      { name: "Fajar Ramadhan", score: 60, rank: "Perlu Bimbingan", status: "Remidi" },
                    ].map((std, idx) => (
                      <div key={idx} className="flex justify-between items-center bg-surface-light p-3 rounded-lg border border-white/5 text-sm">
                        <div>
                          <span className="font-medium text-white block font-inter">{std.name}</span>
                          <span className="text-xs text-blue-300 font-inter">{std.rank}</span>
                        </div>
                        <div className="text-right">
                          <span className={`font-mono font-bold block ${std.score >= 70 ? 'text-primary' : 'text-red-400'}`}>{std.score}</span>
                          <span className={`text-[10px] uppercase font-semibold font-inter ${std.score >= 70 ? 'text-green-400' : 'text-red-400/80'}`}>{std.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
