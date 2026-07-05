"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Button } from "@/components/Button";
import { Plus, BookOpen, Users, LogOut } from "lucide-react";

// Dummy data structure for future API
interface Room {
  id: string;
  name: string;
  topic: string;
  studentCount: number;
}

const DUMMY_ROOMS: Room[] = [
  { id: "rm-1", name: "Dasar Kas Kecil", topic: "Petty Cash", studentCount: 24 },
  { id: "rm-2", name: "Laporan Laba Rugi", topic: "Financial Accounting", studentCount: 18 },
];

export default function TeacherDashboard() {
  const router = useRouter();
  const [rooms, setRooms] = useState<Room[]>([]);

  // Load rooms from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedRoomsList = localStorage.getItem("teacher-rooms-list");
      const baseRooms = savedRoomsList ? JSON.parse(savedRoomsList) : DUMMY_ROOMS;
      
      const updatedRooms = baseRooms.map((room: Room) => {
        const savedName = localStorage.getItem(`room-name-${room.id}`);
        const savedTopic = localStorage.getItem(`room-topic-${room.id}`);
        return {
          ...room,
          name: savedName || room.name,
          topic: savedTopic || room.topic,
        };
      });
      setRooms(updatedRooms);
    }
  }, []);

  const handleCreateRoom = () => {
    const newId = `rm-${Date.now()}`;
    const newRoom: Room = {
      id: newId,
      name: "Ruang Kelas Baru",
      topic: "Topik Belum Ditentukan",
      studentCount: 0,
    };
    
    // Store defaults in localStorage so they exist immediately
    localStorage.setItem(`room-name-${newId}`, newRoom.name);
    localStorage.setItem(`room-topic-${newId}`, newRoom.topic);
    
    const updatedRooms = [...rooms, newRoom];
    setRooms(updatedRooms);
    localStorage.setItem("teacher-rooms-list", JSON.stringify(updatedRooms));
  };

  return (
    <div className="min-h-screen bg-background text-white p-4 sm:p-8 font-inter bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/10 via-background to-background">
      
      {/* Header */}
      <header className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center mb-12 border-b border-accent/20 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-orbitron font-bold text-accent text-glow-gold">
            Pusat Komando Guru
          </h1>
          <p className="text-blue-200 mt-2">Kelola Ruang Belajar dan pantau Siswa Anda.</p>
        </div>
        <Button variant="ghost" onClick={() => router.push("/")} className="text-red-400 hover:text-red-300 hover:bg-red-400/10">
          <LogOut className="mr-2" size={18} /> Keluar
        </Button>
      </header>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-orbitron">Daftar Ruang Belajar</h2>
          <Button variant="accent" onClick={handleCreateRoom} className="flex items-center gap-2">
            <Plus size={18} /> Buat Ruang Baru
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rooms.map((room, idx) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-panel p-6 rounded-xl border border-accent/30 hover:border-accent/60 transition-colors group cursor-pointer"
              onClick={() => router.push(`/teacher/room/${room.id}`)}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="bg-accent/20 p-3 rounded-lg text-accent">
                  <BookOpen size={24} />
                </div>
                <span className="text-xs bg-surface-light px-3 py-1 rounded-full text-blue-200 border border-white/10">
                  {room.id.toUpperCase()}
                </span>
              </div>
              
              <h3 className="text-xl font-bold font-orbitron mb-1 group-hover:text-accent transition-colors">
                {room.name}
              </h3>
              <p className="text-sm text-blue-300 mb-6">{room.topic}</p>
              
              <div className="flex items-center gap-2 text-sm text-blue-100 bg-black/20 p-3 rounded-lg">
                <Users size={16} className="text-accent" />
                <span>{room.studentCount} Siswa Terdaftar</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
