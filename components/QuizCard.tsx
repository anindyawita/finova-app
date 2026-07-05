"use client";

import { motion } from "framer-motion";
import { Button } from "./Button";
import { CheckCircle2, XCircle } from "lucide-react";

interface Option {
  id: string;
  text: string;
}

interface QuizCardProps {
  question: string;
  options: Option[];
  selectedOption?: string;
  correctOption?: string;
  onSelect: (id: string) => void;
  onSubmit: () => void;
  isAnswered: boolean;
}

export function QuizCard({
  question,
  options,
  selectedOption,
  correctOption,
  onSelect,
  onSubmit,
  isAnswered,
}: QuizCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-panel p-4 sm:p-8 rounded-2xl border-t-4 border-primary shadow-neon-cyan max-w-3xl w-full mx-auto"
    >
      <h3 className="text-lg md:text-2xl font-inter text-white mb-6 md:mb-8 leading-relaxed">
        {question}
      </h3>

      <div className="space-y-4 mb-8">
        {options.map((opt) => {
          const isSelected = selectedOption === opt.id;
          const isCorrect = correctOption === opt.id;
          const showCorrect = isAnswered && isCorrect;
          const showWrong = isAnswered && isSelected && !isCorrect;

          let bgClass = "bg-surface-light border-white/20 hover:border-primary/50 text-white";
          if (isSelected) bgClass = "bg-primary/20 border-primary shadow-neon-cyan text-white";
          if (showCorrect) bgClass = "bg-green-500/20 border-green-500 shadow-[0_0_15px_rgba(34,197,94,0.5)] text-green-100";
          if (showWrong) bgClass = "bg-red-500/20 border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)] text-red-100";

          return (
            <motion.button
              key={opt.id}
              whileHover={!isAnswered ? { scale: 1.02 } : {}}
              whileTap={!isAnswered ? { scale: 0.98 } : {}}
              onClick={() => !isAnswered && onSelect(opt.id)}
              disabled={isAnswered}
              className={`w-full text-left p-3 sm:p-4 rounded-xl border-2 transition-all flex justify-between items-center ${bgClass}`}
            >
              <span className="font-inter text-base sm:text-lg pr-2">{opt.text}</span>
              {showCorrect && <CheckCircle2 className="text-green-500 flex-shrink-0" />}
              {showWrong && <XCircle className="text-red-500 flex-shrink-0" />}
            </motion.button>
          );
        })}
      </div>

      <div className="flex justify-end">
        <Button 
          onClick={onSubmit} 
          disabled={!selectedOption || isAnswered}
          className="w-full md:w-auto px-10"
        >
          Konfirmasi Enkripsi
        </Button>
      </div>
    </motion.div>
  );
}
