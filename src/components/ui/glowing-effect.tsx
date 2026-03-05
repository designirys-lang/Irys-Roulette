"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

interface GlowingEffectProps {
  blur?: number;
  inactiveZone?: number;
  proximity?: number;
  spread?: number;
  variant?: "default" | "white";
  glow?: boolean;
  borderWidth?: number;
  disabled?: boolean;
  movementDuration?: number;
}

export function GlowingEffect({
  blur = 0,
  inactiveZone = 0.7,
  proximity = 0,
  spread = 20,
  variant = "default",
  glow = false,
  borderWidth = 1,
  disabled = false,
  movementDuration = 2,
}: GlowingEffectProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number>(0);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const opacity = useMotionValue(0);

  const springX = useSpring(x, {
    duration: movementDuration * 1000,
    bounce: 0,
  });
  const springY = useSpring(y, {
    duration: movementDuration * 1000,
    bounce: 0,
  });

  useEffect(() => {
    if (disabled) return;

    const container = containerRef.current;
    if (!container) return;

    const handleMove = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distX = clientX - centerX;
      const distY = clientY - centerY;
      const distance = Math.sqrt(distX * distX + distY * distY);
      const maxDistance = Math.max(rect.width, rect.height) * inactiveZone;

      if (proximity > 0) {
        const proximityDistance = Math.max(rect.width, rect.height) * (proximity / 100);
        if (distance > proximityDistance) {
          opacity.set(0);
          return;
        }
      }

      if (distance < maxDistance) {
        opacity.set(0);
        return;
      }

      opacity.set(1);

      const relativeX = clientX - rect.left;
      const relativeY = clientY - rect.top;

      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }

      animationFrameRef.current = requestAnimationFrame(() => {
        x.set(relativeX);
        y.set(relativeY);
      });
    };

    const handleMouseMove = (e: MouseEvent) => {
      handleMove(e.clientX, e.clientY);
    };

    const handleMouseLeave = () => {
      opacity.set(0);
    };

    window.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [disabled, inactiveZone, proximity, x, y, opacity]);

  const getGradientColors = () => {
    if (variant === "white") {
      return ["rgba(255,255,255,0)", "rgba(255,255,255,1)", "rgba(255,255,255,0)"];
    }
    // Mint accent gradient
    return [
      "rgba(82,255,214,0)",
      "rgba(82,255,214,1)",
      "rgba(30,155,219,1)",
      "rgba(82,255,214,0)",
    ];
  };

  return (
    <motion.div
      ref={containerRef}
      style={{
        opacity,
      }}
      className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300"
    >
      <div
        className="absolute inset-0 rounded-[inherit]"
        style={{
          borderWidth,
          borderStyle: "solid",
          borderColor: "transparent",
        }}
      >
        <motion.div
          className="absolute rounded-[inherit]"
          style={{
            top: -spread,
            left: -spread,
            right: -spread,
            bottom: -spread,
            background: `radial-gradient(circle at var(--glow-x) var(--glow-y), ${getGradientColors().join(", ")})`,
            filter: blur > 0 ? `blur(${blur}px)` : undefined,
            ["--glow-x" as string]: springX,
            ["--glow-y" as string]: springY,
          }}
        />
      </div>
      {glow && (
        <motion.div
          className="absolute -inset-1 rounded-[inherit] opacity-50"
          style={{
            background: `radial-gradient(circle at var(--glow-x) var(--glow-y), ${getGradientColors().join(", ")})`,
            filter: `blur(${blur + 10}px)`,
            ["--glow-x" as string]: springX,
            ["--glow-y" as string]: springY,
          }}
        />
      )}
    </motion.div>
  );
}
