"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { HUD } from "@/components/HUD";
import { QuizCard } from "@/components/QuizCard";
import { DialogBox } from "@/components/DialogBox";
import { AnimatePresence } from "framer-motion";

// Dummy quiz data
const QUIZ_DATA = [
  {
    id: "q1",
    question: "Manakah dari pengeluaran berikut yang paling tepat menggunakan dana Kas Kecil?",
    options: [
      { id: "a", text: "Pembelian mesin fotokopi baru seharga Rp 15.000.000" },
      { id: "b", text: "Pembayaran gaji karyawan bulanan" },
      { id: "c", text: "Pembelian materai dan konsumsi rapat sebesar Rp 150.000" },
      { id: "d", text: "Pembayaran sewa gedung tahunan" },
    ],
    correctOption: "c",
    dialog: "Tepat sekali, User! Kas kecil digunakan untuk pengeluaran rutin yang jumlahnya relatif kecil. Kita selangkah lebih dekat untuk memperbaiki Distorsi di distrik ini.",
    errorDialog: "Analisa kembali, User. Kas kecil tidak dirancang untuk transaksi bernilai besar atau investasi aset.",
  }
];

export default function QuizBattle() {
  const router = useRouter();
  
  // const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string>();
  const [isAnswered, setIsAnswered] = useState(false);
  const [showDialog, setShowDialog] = useState(false);
  const [dialogText, setDialogText] = useState("");

  const question = QUIZ_DATA[0];

  const handleSubmit = () => {
    setIsAnswered(true);
    const isCorrect = selectedOption === question.correctOption;
    setDialogText(isCorrect ? question.dialog : question.errorDialog);
    setShowDialog(true);
  };

  const handleNext = () => {
    // In a real app, go to next question or show reward if finished
    router.push("/student/reward");
  };

  return (
    <main className="min-h-screen bg-background relative flex flex-col justify-start pt-28 pb-20 px-4 overflow-y-auto">
      <HUD studentName="User 704" level={1} xp={0} rank="Novice" />
      
      {/* Background with glitch/grid effect */}
      <div className="absolute inset-0 bg-city bg-cover bg-center opacity-50 mix-blend-screen" />
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/60 to-background/90" />
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#00F0FF_1px,transparent_1px)] [background-size:20px_20px]" />
      
      <div className="relative z-10 w-full perspective-1000">
        {/* Battle Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-orbitron font-bold text-secondary text-glow-purple">
            Distrik Kas Kecil
          </h2>
          <p className="text-blue-200 font-inter">Tingkat Ancaman: Sedang</p>
        </div>

        <AnimatePresence mode="wait">
          {!showDialog && (
            <QuizCard
              key="quiz-card"
              question={question.question}
              options={question.options}
              selectedOption={selectedOption}
              correctOption={question.correctOption}
              onSelect={setSelectedOption}
              onSubmit={handleSubmit}
              isAnswered={isAnswered}
            />
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {showDialog && (
          <DialogBox 
            text={dialogText}
            onNext={handleNext}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
