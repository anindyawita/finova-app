"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface DialogBoxProps {
  speakerName?: string;
  text: string;
  onComplete?: () => void;
  onNext?: () => void;
}

export function DialogBox({
  speakerName = "ARVA",
  text,
  onComplete,
  onNext,
}: DialogBoxProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    setDisplayedText("");
    setIsTyping(true);
    let i = 0;
    const intervalId = setInterval(() => {
      setDisplayedText(text.slice(0, i + 1));
      i++;
      if (i === text.length) {
        clearInterval(intervalId);
        setIsTyping(false);
        if (onComplete) onComplete();
      }
    }, 15); // Faster typing speed for faster response

    return () => clearInterval(intervalId);
  }, [text, onComplete]);

  const handleSkip = () => {
    setDisplayedText(text);
    setIsTyping(false);
    if (onComplete) onComplete();
  };

  const handleBoxClick = () => {
    if (isTyping) {
      handleSkip();
    } else if (onNext) {
      onNext();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 80 }}
      className="fixed bottom-6 left-0 w-full z-50 flex justify-center px-4"
    >
      <div className="w-full max-w-5xl flex items-end gap-3 sm:gap-6 relative">
        {/* ARVA Character Portrait (Directly on the left of bubble, non-overlapping) */}
        <motion.div 
          animate={{ y: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="w-16 h-16 sm:w-36 sm:h-36 flex-shrink-0 relative overflow-hidden rounded-xl sm:rounded-2xl border-2 sm:border-4 border-primary shadow-neon-cyan bg-background/90"
        >
          <img src="/OWL.png" alt="ARVA" className="w-full h-full object-contain p-1" />
        </motion.div>

        {/* Dialog Panel Skewed */}
        <div className="flex-1 relative">
          {/* Speaker Name Tag */}
          <div className="inline-block bg-primary border-l-2 sm:border-l-4 border-r-2 sm:border-r-4 border-white text-background px-4 py-0.5 sm:px-6 sm:py-1 transform -skew-x-12 mb-[-2px] relative z-20 shadow-[0_0_15px_rgba(0,240,255,0.8)] ml-4 sm:ml-6">
            <span className="block transform skew-x-12 font-orbitron font-bold text-sm sm:text-lg tracking-widest">
              {speakerName}
            </span>
          </div>

          {/* Interactive bubble panel */}
          <div 
            onClick={handleBoxClick}
            className="glass-panel-glow border-primary bg-background/95 p-4 sm:p-6 lg:p-8 transform -skew-x-3 sm:-skew-x-6 relative shadow-neon-cyan cursor-pointer select-none"
          >
            <div className="transform skew-x-3 sm:skew-x-6">
              <div className="min-h-[60px] sm:min-h-[70px] font-inter text-sm sm:text-lg md:text-xl leading-relaxed text-blue-50">
                {displayedText}
                {isTyping && (
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.5 }}
                    className="inline-block w-3 h-6 bg-primary ml-1 align-middle"
                  />
                )}
              </div>

              <div className="flex justify-end mt-4">
                {isTyping ? (
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleSkip(); }} 
                    className="text-sm font-bold uppercase tracking-widest text-primary/70 hover:text-primary focus:outline-none"
                  >
                    [ LEWATI ]
                  </button>
                ) : (
                  onNext && (
                    <button 
                      onClick={(e) => { e.stopPropagation(); onNext(); }} 
                      className="text-sm font-bold uppercase tracking-widest text-primary animate-pulse focus:outline-none"
                    >
                      Lanjut &gt;&gt;
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
