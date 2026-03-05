"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Palette, Copy, Check } from "lucide-react";
import { GlowingCard } from "@/components/ui/glowing-card";
import { RainbowButton } from "@/components/ui/rainbow-button";
import { generatePalette, type PaletteColor } from "@/lib/mock-data";

function ColorSwatch({ color, index }: { color: PaletteColor; index: number }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(color.hex);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1, duration: 0.3 }}
      className="group flex flex-1 flex-col items-center gap-3"
    >
      <button
        onClick={handleCopy}
        className="relative aspect-square w-full max-w-[120px] cursor-pointer overflow-hidden rounded-xl border-2 border-transparent transition-all duration-200 hover:scale-105 hover:border-white/20 hover:shadow-[0_0_20px_var(--swatch-color)]"
        style={
          {
            backgroundColor: color.hex,
            "--swatch-color": `${color.hex}66`,
          } as React.CSSProperties
        }
      >
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/30">
          {copied ? (
            <Check className="h-5 w-5 text-white" />
          ) : (
            <Copy className="h-5 w-5 text-white opacity-0 transition-opacity group-hover:opacity-100" />
          )}
        </div>
      </button>
      <div className="text-center">
        <p className="text-xs font-medium text-foreground">{color.name}</p>
        <p className="font-mono text-xs text-muted-foreground">{color.hex}</p>
      </div>
    </motion.div>
  );
}

export function ColorPaletteGenerator() {
  const [colors, setColors] = useState<PaletteColor[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setColors(generatePalette());
      setIsGenerating(false);
    }, 400);
  };

  return (
    <section id="palette" className="relative scroll-mt-20 px-6 py-16">
      {/* Subtle mint ambient glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 bottom-0 h-60 w-60 rounded-full bg-accent/[0.04] blur-[100px]" />
      </div>
      <div className="relative mx-auto max-w-7xl">
        {/* Section header */}
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold md:text-4xl">
            <span className="text-foreground">Color Palette </span>
            <span className="bg-gradient-to-r from-accent to-accent/60 bg-clip-text text-transparent">Generator</span>
          </h2>
          <p className="mx-auto max-w-xl text-muted-foreground">
            Generate bold, trend-driven color palettes to fuel your sprite
            concepts.
          </p>
        </div>

        {/* Generate button */}
        <div className="mb-12 flex justify-center">
          <RainbowButton
            size="lg"
            onClick={handleGenerate}
            disabled={isGenerating}
          >
            <Palette className="h-5 w-5" />
            {isGenerating ? "Generating..." : "Generate Palette"}
          </RainbowButton>
        </div>

        {/* Palette display */}
        <AnimatePresence mode="wait">
          {colors.length > 0 && (
            <motion.div
              key={colors[0].hex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <GlowingCard glow blur={6} spread={40}>
                <div className="flex flex-wrap justify-center gap-6 py-4 md:flex-nowrap md:gap-8">
                  {colors.map((color, index) => (
                    <ColorSwatch
                      key={`${color.hex}-${index}`}
                      color={color}
                      index={index}
                    />
                  ))}
                </div>
              </GlowingCard>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty state */}
        {colors.length === 0 && !isGenerating && (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-accent/10 py-20 text-center">
            <Palette className="mb-4 h-10 w-10 text-accent/20" />
            <p className="text-muted-foreground/60">
              Generate a bold color palette to inspire your next design
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
