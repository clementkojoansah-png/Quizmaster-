import React, { ReactNode } from "react";
import { cn } from "../lib/utils";

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export function Card({ children, className, onClick }: CardProps) {
  return (
    <div 
      onClick={onClick}
      className={cn(
        "bg-white rounded-[32px] p-8 text-[#1A1A1A] shadow-[0_10px_0_0_rgba(0,0,0,0.2)] overflow-hidden transition-all",
        onClick && "cursor-pointer hover:translate-y-[-2px] hover:shadow-[0_12px_0_0_rgba(0,0,0,0.2)] active:translate-y-[4px] active:shadow-[0_6px_0_0_rgba(0,0,0,0.2)]",
        className
      )}
    >
      {children}
    </div>
  );
}

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'yellow' | 'cyan' | 'pink' | 'blue';
  size?: 'sm' | 'md' | 'lg';
  children?: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
}

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className, 
  disabled,
  ...props 
}: ButtonProps) {
  const variants = {
    primary: "bg-[#5839F6] text-white shadow-[0_6px_0_0_#3A22A8] active:shadow-none active:translate-y-[6px]",
    secondary: "bg-[#1A1A1A] text-white shadow-[0_6px_0_0_#000000] active:shadow-none active:translate-y-[6px]",
    outline: "border-4 border-[#1A1A1A] text-[#1A1A1A] hover:bg-gray-50",
    ghost: "text-[#5839F6] hover:bg-[#5839F6]/10",
    yellow: "bg-[#FFD700] text-[#1A1A1A] shadow-[0_6px_0_0_#B8860B] active:shadow-none active:translate-y-[6px]",
    cyan: "bg-[#00FFBF] text-[#1A1A1A] shadow-[0_6px_0_0_#008B6B] active:shadow-none active:translate-y-[6px]",
    pink: "bg-[#FF007F] text-white shadow-[0_6px_0_0_#A30052] active:shadow-none active:translate-y-[6px]",
    blue: "bg-[#00BFFF] text-white shadow-[0_6px_0_0_#0077A3] active:shadow-none active:translate-y-[6px]",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm font-bold",
    md: "px-6 py-3 font-black",
    lg: "px-10 py-5 text-xl font-black",
  };

  return (
    <button 
      className={cn(
        "inline-flex items-center justify-center rounded-2xl transition-all focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-tight",
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
