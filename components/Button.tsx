"use client";

import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "accent" | "ghost";
  glow?: boolean;
  size?: "sm" | "md" | "lg";
}

export function Button({ className, variant = "primary", size = "md", glow = true, children, ...props }: ButtonProps) {
  const variants = {
    primary: "bg-primary/20 border-primary text-primary hover:bg-primary/45",
    secondary: "bg-secondary/20 border-secondary text-secondary hover:bg-secondary/45",
    accent: "bg-accent/20 border-accent text-accent hover:bg-accent/45",
    ghost: "border-transparent text-white hover:bg-white/10",
  };

  const glowClasses = {
    primary: "shadow-neon-cyan hover:shadow-[0_0_20px_rgba(0,240,255,0.7)]",
    secondary: "shadow-neon-purple hover:shadow-[0_0_20px_rgba(178,75,243,0.7)]",
    accent: "shadow-neon-gold hover:shadow-[0_0_20px_rgba(255,209,102,0.7)]",
    ghost: "",
  };

  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3",
    lg: "px-10 py-4 text-xl",
  };

  return (
    <button
      className={cn(
        "rounded-lg border-2 font-orbitron tracking-wider transition-all duration-75 active:scale-95 hover:scale-105 active:duration-75 backdrop-blur-sm cursor-pointer",
        variants[variant],
        sizeClasses[size],
        glow && glowClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
