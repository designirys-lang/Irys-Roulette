"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Dices, Lightbulb, TrendingUp, Heart } from "lucide-react";
import { GlowingCard } from "@/components/ui/glowing-card";
import { RainbowButton } from "@/components/ui/rainbow-button";
import { generateIdeas, type Idea } from "@/lib/mock-data";

export function IdeaGenerator() {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [isSpinning, setIsSpinning] = useState(false);

  const handleGenerate = () => {
    setIsSpinning(true);
    setTimeout(() => {
      setIdeas(generateIdeas());
      setIsSpinning(false);
    }, 600);
  };

  return (
    <section id="ideas" className="relative scroll-mt-20 px-6 py-16">
      {/* Subtle mint ambient glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-20 top-0 h-60 w-60 rounded-full bg-accent/[0.04] blur-[100px]" />
      </div>
      <div className="relative mx-auto max-w-7xl">
        {/* Section header */}
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold md:text-4xl">
            <span className="text-foreground">Idea </span>
            <span className="bg-gradient-to-r from-accent to-accent/60 bg-clip-text text-transparent">Generator</span>
          </h2>
          <p className="mx-auto max-w-xl text-muted-foreground">
            Spin the wheel and get 3 fresh concept ideas for your next sprite
            social media post.
          </p>
        </div>

        {/* Generate button */}
        <div className="mb-12 flex justify-center">
          <RainbowButton
            size="lg"
            onClick={handleGenerate}
            disabled={isSpinning}
          >
            <Dices
              className={`h-5 w-5 ${isSpinning ? "animate-spin-slow" : ""}`}
            />
            {isSpinning ? "Spinning..." : "Generate Ideas"}
          </RainbowButton>
        </div>

        {/* Ideas grid */}
        <AnimatePresence mode="wait">
          {ideas.length > 0 && (
            <motion.div
              key={ideas[0].id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid gap-6 md:grid-cols-3"
            >
              {ideas.map((idea, index) => (
                <motion.div
                  key={idea.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.15, duration: 0.4 }}
                >
                  <GlowingCard glow blur={4} spread={30}>
                    <div className="space-y-4">
                      {/* Title */}
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 rounded-lg bg-accent/10 p-2">
                          <Lightbulb className="h-4 w-4 text-accent" />
                        </div>
                        <h3 className="text-lg font-semibold text-foreground">
                          {idea.title}
                        </h3>
                      </div>

                      {/* Description */}
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {idea.description}
                      </p>

                      {/* Trend angle */}
                      <div className="flex items-start gap-2 rounded-lg bg-accent-secondary/5 p-3">
                        <TrendingUp className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-secondary" />
                        <p className="text-xs text-accent-secondary">
                          {idea.trendAngle}
                        </p>
                      </div>

                      {/* Emotional hook */}
                      <div className="flex items-start gap-2 rounded-lg bg-accent/5 p-3">
                        <Heart className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                        <p className="text-xs text-accent">
                          {idea.emotionalHook}
                        </p>
                      </div>
                    </div>
                  </GlowingCard>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty state */}
        {ideas.length === 0 && !isSpinning && (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-accent/10 py-20 text-center">
            <Dices className="mb-4 h-10 w-10 text-accent/20" />
            <p className="text-muted-foreground/60">
              Hit the button to generate your first batch of ideas
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
