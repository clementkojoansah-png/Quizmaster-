import { motion } from "motion/react";
import { BookOpen, RefreshCw, Trophy, Home } from "lucide-react";
import { Button, Card } from "./UI";

interface QuizSummaryProps {
  score: number;
  total: number;
  onRestart: () => void;
  onHome: () => void;
}

export function QuizSummary({ score, total, onRestart, onHome }: QuizSummaryProps) {
  const percentage = Math.round((score / total) * 100);
  
  let title = "Great job!";
  let message = "You've got a solid handle on this topic.";
  
  if (percentage === 100) {
    title = "Perfect Score!";
    message = "You're an absolute genius!";
  } else if (percentage < 50) {
    title = "Keep Learning!";
    message = "Practice makes perfect. Why not try again?";
  }

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center space-y-12 py-12"
    >
      <div className="relative inline-block">
        <div className="absolute inset-0 bg-[#FFD700] blur-[100px] opacity-40 -z-10 animate-pulse" />
        <motion.div
           animate={{ rotate: [0, 5, -5, 0] }}
           transition={{ duration: 2, repeat: Infinity }}
        >
          <Trophy size={120} className="mx-auto text-[#FFD700] drop-shadow-[0_8px_0_rgba(0,0,0,0.2)]" />
        </motion.div>
      </div>

      <div className="space-y-4">
        <h2 className="text-6xl font-black text-white tracking-tighter drop-shadow-lg">{title}</h2>
        <p className="text-white/70 text-2xl font-bold">{message}</p>
      </div>

      <div className="flex justify-center gap-8">
        <Card className="text-center w-48 bg-white border-none shadow-[0_12px_0_0_rgba(0,0,0,0.2)]">
          <div className="text-5xl font-black text-[#5839F6]">{score}</div>
          <div className="text-sm uppercase tracking-widest font-black text-[#5839F6]/40 mt-2">Correct</div>
        </Card>
        <Card className="text-center w-48 bg-[#00FFBF] border-none shadow-[0_12px_0_0_#008B6B]">
          <div className="text-5xl font-black text-[#1A1A1A]">{percentage}%</div>
          <div className="text-sm uppercase tracking-widest font-black text-[#1A1A1A]/40 mt-2">Accuracy</div>
        </Card>
      </div>

      <div className="pt-10 flex flex-col sm:flex-row gap-6 justify-center">
        <Button onClick={onRestart} className="gap-3" size="lg" variant="yellow">
          <RefreshCw size={24} strokeWidth={3} />
          Try Again
        </Button>
        <Button onClick={onHome} variant="primary" className="gap-3" size="lg">
          <Home size={24} strokeWidth={3} />
          New Category
        </Button>
      </div>
    </motion.div>
  );
}
