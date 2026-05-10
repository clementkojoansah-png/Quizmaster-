import { motion, AnimatePresence } from "motion/react";
import { Question } from "../types";
import { Card, Button } from "./UI";
import { CheckCircle2, XCircle } from "lucide-react";
import { cn } from "../lib/utils";

interface QuestionCardProps {
  question: Question;
  categoryName?: string;
  selectedAnswer: string | null;
  onSelect: (answer: string) => void;
  showFeedback?: boolean;
}

export function QuestionCard({ question, categoryName, selectedAnswer, onSelect, showFeedback }: QuestionCardProps) {
  const colors = [
    { bg: "bg-[#FFD700]", hover: "hover:bg-[#FFE033]", shadow: "shadow-[0_8px_0_0_#B8860B]", text: "text-[#1A1A1A]", accent: "bg-white/40", label: "A" },
    { bg: "bg-[#00FFBF]", hover: "hover:bg-[#33FFCC]", shadow: "shadow-[0_8px_0_0_#008B6B]", text: "text-[#1A1A1A]", accent: "bg-white/40", label: "B" },
    { bg: "bg-[#FF007F]", hover: "hover:bg-[#FF3399]", shadow: "shadow-[0_8px_0_0_#A30052]", text: "text-white", accent: "bg-white/20", label: "C" },
    { bg: "bg-[#00BFFF]", hover: "hover:bg-[#33CCFF]", shadow: "shadow-[0_8px_0_0_#0077A3]", text: "text-white", accent: "bg-white/20", label: "D" },
  ];

  return (
    <div className="space-y-10">
      <div className="bg-white rounded-[40px] p-12 text-[#1A1A1A] shadow-[0_12px_0_0_rgba(0,0,0,0.2)] relative">
        {categoryName && (
          <div className="absolute -top-6 left-12 bg-[#FF007F] text-white px-6 py-2 rounded-xl font-black text-sm uppercase tracking-tighter shadow-lg">
            {categoryName}
          </div>
        )}
        <h1 className="text-3xl sm:text-4xl font-black leading-tight text-center">
          {question.text}
        </h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === option;
          const isCorrect = option === question.correctAnswer;
          const isWrong = isSelected && !isCorrect;
          const color = colors[index % colors.length];
          
          return (
            <motion.button
              key={index}
              whileTap={{ scale: 0.98, translateY: 4 }}
              onClick={() => !showFeedback && onSelect(option)}
              disabled={showFeedback}
              className={cn(
                "group relative p-6 rounded-3xl text-xl font-black text-left transition-all flex items-center gap-4",
                color.bg,
                color.hover,
                color.text,
                color.shadow,
                "active:shadow-none active:translate-y-2",
                showFeedback && !isCorrect && !isSelected && "opacity-40 grayscale-[0.5]",
                showFeedback && isCorrect && "ring-8 ring-white/30",
                showFeedback && isWrong && "ring-8 ring-black/10"
              )}
            >
              <span className={cn("w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0 transition-transform group-hover:scale-110", color.accent)}>
                {color.label}
              </span>
              <span className="flex-1 leading-tight">{option}</span>
              
              <AnimatePresence>
                {showFeedback && (isCorrect || isWrong) && (
                  <motion.div
                    initial={{ scale: 0, rotate: -20 }}
                    animate={{ scale: 1, rotate: 0 }}
                    className={cn(
                      "absolute -top-3 -right-3 w-10 h-10 rounded-full flex items-center justify-center border-4 border-white shadow-lg",
                      isCorrect ? "bg-emerald-500" : "bg-rose-500"
                    )}
                  >
                    {isCorrect ? <CheckCircle2 size={20} className="text-white" /> : <XCircle size={20} className="text-white" />}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {showFeedback && question.explanation && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            className="p-8 bg-[#1A1A1A] border-4 border-white/10 rounded-[32px] text-white text-lg leading-relaxed text-center"
          >
            <span className="text-[#00FFBF] font-black uppercase tracking-widest text-sm block mb-3 italic">Did you know?</span>
            {question.explanation}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
