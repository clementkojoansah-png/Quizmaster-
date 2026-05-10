/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { QuizState, Question, QuizCategory } from './types';
import { CategoryGrid } from './components/CategoryGrid';
import { QuestionCard } from './components/QuestionCard';
import { QuizSummary } from './components/QuizSummary';
import { Button } from './components/UI';
import { generateQuestions } from './services/geminiService';
import { Sparkles, BrainCircuit, ChevronRight, ArrowLeft, Loader2 } from 'lucide-react';
import { cn } from './lib/utils';

const INITIAL_STATE: QuizState = {
  category: null,
  questions: [],
  currentQuestionIndex: 0,
  score: 0,
  userAnswers: {},
  status: 'idle'
};

export default function App() {
  const [state, setState] = useState<QuizState>(INITIAL_STATE);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(30);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (state.status === 'active' && !isAnswerRevealed && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && !isAnswerRevealed) {
      setIsAnswerRevealed(true);
    }
    return () => clearInterval(timer);
  }, [state.status, isAnswerRevealed, timeLeft]);

  const startQuiz = useCallback(async (category: QuizCategory) => {
    setState(prev => ({ ...prev, category, status: 'loading' }));
    setError(null);
    setTimeLeft(30);
    
    try {
      const questions = await generateQuestions(category);
      setState(prev => ({
        ...prev,
        questions,
        status: 'active',
        currentQuestionIndex: 0,
        score: 0,
        userAnswers: {}
      }));
    } catch (err) {
      setError("Failed to generate questions. Please try again.");
      setState(prev => ({ ...prev, status: 'idle' }));
    }
  }, []);

  const handleAnswerSelect = (answer: string) => {
    if (isAnswerRevealed) return;

    const currentQuestion = state.questions[state.currentQuestionIndex];
    const isCorrect = answer === currentQuestion.correctAnswer;

    setState(prev => ({
      ...prev,
      userAnswers: { ...prev.userAnswers, [currentQuestion.id]: answer },
      score: isCorrect ? prev.score + 1 : prev.score
    }));

    setIsAnswerRevealed(true);
  };

  const nextQuestion = () => {
    setIsAnswerRevealed(false);
    setTimeLeft(30);
    if (state.currentQuestionIndex < state.questions.length - 1) {
      setState(prev => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1
      }));
    } else {
      setState(prev => ({ ...prev, status: 'finished' }));
    }
  };

  const resetQuiz = () => {
    setState(INITIAL_STATE);
    setIsAnswerRevealed(false);
    setTimeLeft(30);
  };

  const currentQuestion = state.questions[state.currentQuestionIndex];
  const progress = state.questions.length > 0 
    ? ((state.currentQuestionIndex + (isAnswerRevealed ? 1 : 0)) / state.questions.length) * 100 
    : 0;

  return (
    <div className="min-h-screen bg-[#5839F6] text-white selection:bg-[#FF007F] selection:text-white font-sans flex flex-col">
      <header className="h-24 px-6 sm:px-12 flex items-center justify-between bg-[#4D2EDC] border-b-4 border-black/20 sticky top-0 z-50">
        <div className="flex items-center gap-4 cursor-pointer" onClick={resetQuiz}>
          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg">
            <div className="w-6 h-6 bg-[#5839F6] rounded-full animate-bounce"></div>
          </div>
          <span className="text-2xl font-black tracking-tighter">QUIZMASTER</span>
        </div>
        
        <div className="flex items-center gap-4 sm:gap-8">
          <div className="bg-[#3A22A8] px-4 sm:px-6 py-2 rounded-2xl border-2 border-white/10 hidden xs:flex items-center">
            <span className="text-[10px] font-black opacity-60 uppercase tracking-widest mr-2 sm:mr-3">Score</span>
            <span className="text-xl font-black text-[#FFD700] leading-none">{state.score * 10}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer border-2 border-white/5">
              <span className="font-bold">⚙️</span>
            </div>
          </div>
        </div>
      </header>

      {state.status === 'active' && (
        <div className="px-6 sm:px-12 py-6 bg-[#4D2EDC]/30 border-b-4 border-black/5">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-end mb-4">
              <span className="text-sm sm:text-lg font-black tracking-wide uppercase">
                Question <span className="text-[#00FFBF]">{String(state.currentQuestionIndex + 1).padStart(2, '0')}</span> 
                <span className="opacity-30 font-medium ml-2">/ {String(state.questions.length).padStart(2, '0')}</span>
              </span>
              <span className="text-sm sm:text-lg font-black text-[#00FFBF] tracking-widest uppercase">
                {Math.round(progress)}% Complete
              </span>
            </div>
            <div className="w-full h-6 bg-[#3A22A8] rounded-2xl overflow-hidden p-1 border-2 border-white/5">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                className="h-full bg-[#00FFBF] rounded-xl shadow-[0_0_20px_rgba(0,255,191,0.4)]"
              />
            </div>
          </div>
        </div>
      )}

      <main className={cn(
        "flex-1 flex flex-col px-6 py-12",
        state.status === 'active' ? "justify-start" : "items-center justify-center"
      )}>
        <div className="max-w-4xl w-full mx-auto">
          <AnimatePresence mode="wait">
            {state.status === 'idle' && (
              <motion.div
                key="landing"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="space-y-16 text-center"
              >
                <div className="space-y-6">
                  <motion.div 
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    className="inline-block px-6 py-2 bg-[#FF007F] text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-[0_4px_0_0_#A30052]"
                  >
                    🚀 Get Started
                  </motion.div>
                  <h1 className="text-6xl sm:text-8xl font-black tracking-tighter leading-[0.9] drop-shadow-[0_8px_0_rgba(0,0,0,0.2)]">
                    CHOOSE YOUR <br/> <span className="text-[#00FFBF]">CHALLENGE</span>
                  </h1>
                  <p className="text-white/60 text-xl font-bold max-w-xl mx-auto leading-relaxed">
                    Test your limits with AI-generated questions designed to push your knowledge to the max.
                  </p>
                </div>

                <div className="max-w-3xl mx-auto">
                  <CategoryGrid onSelect={startQuiz} />
                </div>
                
                {error && (
                  <div className="p-6 bg-red-500 text-white rounded-[32px] border-4 border-black/20 font-black shadow-xl max-w-md mx-auto">
                    {error}
                  </div>
                )}
              </motion.div>
            )}

            {state.status === 'loading' && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center space-y-10"
              >
                <div className="relative">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-32 h-32 border-[12px] border-white/10 border-t-[#00FFBF] rounded-full drop-shadow-[0_0_20px_rgba(0,255,191,0.5)]"
                  />
                  <div className="absolute inset-0 flex items-center justify-center font-black text-4xl text-[#00FFBF]">
                    🧠
                  </div>
                </div>
                <div className="text-center space-y-2">
                  <h3 className="text-4xl font-black tracking-tighter italic">CURATING QUESTIONS...</h3>
                  <p className="text-white/50 text-xl font-bold uppercase tracking-widest">Gemini AI is thinking</p>
                </div>
              </motion.div>
            )}

            {state.status === 'active' && currentQuestion && (
              <motion.div
                key="quiz"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, x: -100 }}
                className="space-y-12"
              >
                <div className="flex items-center justify-between">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={resetQuiz}
                    className="text-white/40 hover:text-white font-black text-sm uppercase tracking-widest flex items-center gap-2 group transition-colors"
                  >
                    <ArrowLeft size={20} strokeWidth={3} className="group-hover:-translate-x-1 transition-transform" />
                    Give Up
                  </motion.button>
                  
                  <div className="px-6 py-2 bg-black/20 rounded-2xl border-2 border-white/5">
                    <span className="text-[#FF007F] font-black italic">{state.category?.name}</span>
                  </div>
                </div>

                <QuestionCard 
                  question={currentQuestion}
                  categoryName={state.category?.name}
                  selectedAnswer={state.userAnswers[currentQuestion.id]}
                  onSelect={handleAnswerSelect}
                  showFeedback={isAnswerRevealed}
                />

                <div className="flex justify-center h-20">
                  <AnimatePresence>
                    {isAnswerRevealed && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <Button onClick={nextQuestion} size="lg" variant="cyan" className="group">
                          {state.currentQuestionIndex === state.questions.length - 1 ? 'See Results' : 'Next Question'}
                          <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" strokeWidth={4} />
                        </Button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}

            {state.status === 'finished' && (
              <motion.div
                key="finished"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full"
              >
                <QuizSummary 
                  score={state.score}
                  total={state.questions.length}
                  onRestart={() => state.category && startQuiz(state.category)}
                  onHome={resetQuiz}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <footer className="h-24 bg-[#4D2EDC]/30 backdrop-blur-sm flex items-center justify-center gap-6 sm:gap-12 border-t-4 border-black/10 mt-auto">
        <div className="flex items-center gap-3">
          <div className={cn(
            "w-3 h-3 rounded-full animate-pulse",
            timeLeft < 10 ? "bg-rose-500" : "bg-white"
          )}></div>
          <span className="text-xs sm:text-sm font-black opacity-60 uppercase tracking-widest">
            {state.status === 'active' ? 'Remaining Time' : 'Global Status: Online'}
          </span>
          {state.status === 'active' && (
            <div className="bg-[#1A1A1A] px-4 py-2 rounded-xl border-2 border-white/5 min-w-[80px] text-center">
              <span className={cn(
                "text-sm font-black font-mono transition-colors",
                timeLeft < 10 ? "text-rose-500" : "text-[#00FFBF]"
              )}>
                00:{String(timeLeft).padStart(2, '0')}
              </span>
            </div>
          )}
        </div>
        <div className="w-[2px] h-10 bg-white/10 hidden sm:block"></div>
        <div className="flex items-center gap-4">
          <span className="text-xs font-black opacity-40 uppercase tracking-tight hidden sm:block">AI Model</span>
          <div className="bg-[#1A1A1A] px-4 py-2 rounded-xl border-2 border-white/5">
            <span className="text-sm font-black font-mono text-[#00FFBF]">GEMINI-3-FLASH</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

