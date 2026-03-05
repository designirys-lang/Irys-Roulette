"use client";

import { cn } from "@/lib/utils";
import { GlowingEffect } from "./glowing-effect";

interface GlowingCardProps {
  children: React.ReactNode;
  className?: string;
  blur?: number;
  spread?: number;
  glow?: boolean;
  variant?: "default" | "white";
  borderWidth?: number;
}

export function GlowingCard({
  children,
  className,
  blur = 0,
  spread = 20,
  glow = false,
  variant = "default",
  borderWidth = 1,
}: GlowingCardProps) {
  return (
    <div className={cn("relative rounded-xl", className)}>
      <GlowingEffect
        blur={blur}
        spread={spread}
        glow={glow}
        variant={variant}
        borderWidth={borderWidth}
      />
      <div className="relative rounded-xl border border-border bg-card p-6">
        {children}
      </div>
    </div>
  );
}
