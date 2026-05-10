import { QuizCategory } from "../types";
import { CATEGORIES } from "../constants";
import { Card } from "./UI";
import { motion } from "motion/react";
import * as Icons from "lucide-react";
import { cn } from "../lib/utils";

interface CategoryGridProps {
  onSelect: (category: QuizCategory) => void;
}

export function CategoryGrid({ onSelect }: CategoryGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {CATEGORIES.map((cat, idx) => {
        const Icon = (Icons as any)[cat.icon] || Icons.HelpCircle;
        
        const colorStyles = {
          indigo: "bg-[#5839F6] text-white",
          emerald: "bg-[#00FFBF] text-[#1A1A1A]",
          blue: "bg-[#00BFFF] text-white",
          amber: "bg-[#FFD700] text-[#1A1A1A]",
        }[cat.color as 'indigo' | 'emerald' | 'blue' | 'amber'];

        return (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card 
              onClick={() => onSelect(cat)}
              className={cn(
                "h-full flex flex-col items-center text-center gap-6 p-10",
                colorStyles
              )}
            >
              <div className="w-20 h-20 bg-white/20 rounded-3xl flex items-center justify-center border-4 border-white/20">
                <Icon size={40} strokeWidth={3} />
              </div>
              <div className="space-y-2">
                <h3 className="font-black text-2xl tracking-tight">{cat.name}</h3>
                <p className="opacity-80 text-sm font-medium leading-relaxed">{cat.description}</p>
              </div>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}
