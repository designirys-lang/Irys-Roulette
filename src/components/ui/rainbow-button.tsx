"use client";

import { cn } from "@/lib/utils";

interface RainbowButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  size?: "default" | "lg";
}

export function RainbowButton({
  children,
  className,
  size = "default",
  ...props
}: RainbowButtonProps) {
  return (
    <button
      className={cn(
        "group relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full font-medium text-white transition-all duration-300",
        "hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(82,255,214,0.25)] active:scale-[0.98]",
        "disabled:pointer-events-none disabled:opacity-50",
        size === "lg" ? "px-8 py-4 text-lg" : "px-6 py-3 text-sm",
        className
      )}
      {...props}
    >
      {/* Animated gradient background — mint to blue */}
      <span
        className="absolute inset-0 animate-rainbow bg-[length:200%_200%]"
        style={{
          backgroundImage:
            "linear-gradient(90deg, #52FFD6, #1E9BDB, #52FFD6, #1E9BDB)",
        }}
      />
      {/* Inner bg for text contrast */}
      <span className="absolute inset-[2px] rounded-full bg-[#0F0F12]/80 transition-colors duration-300 group-hover:bg-[#0F0F12]/60" />
      {/* Content */}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );
}
