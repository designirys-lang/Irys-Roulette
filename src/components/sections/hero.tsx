"use client";

import { Logo } from "@/components/ui/logo";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-6 py-24 text-center md:py-32">
      {/* Background gradient blobs — enhanced mint atmosphere */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-accent/12 blur-[140px]" />
        <div className="absolute -bottom-20 left-1/4 h-72 w-72 rounded-full bg-accent/8 blur-[120px]" />
        <div className="absolute -bottom-20 right-1/4 h-72 w-72 rounded-full bg-accent-secondary/6 blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.03] blur-[80px]" />
      </div>

      <div className="relative mx-auto max-w-3xl">
        {/* Logo mark */}
        <div className="mb-6 flex justify-center">
          <div className="relative">
            <Logo size={72} />
            {/* Soft mint halo behind logo */}
            <div className="absolute inset-0 -z-10 scale-150 rounded-full bg-accent/10 blur-2xl" />
          </div>
        </div>

        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/[0.06] px-4 py-1.5 text-sm text-accent/80">
          <span className="inline-block h-2 w-2 animate-glow-pulse rounded-full bg-accent" />
          Internal Creative Lab
        </div>

        <h1 className="mb-6 text-5xl font-bold tracking-tight md:text-7xl">
          <span className="text-foreground">Irys</span>{" "}
          <span className="bg-gradient-to-r from-accent via-accent/70 to-accent-secondary bg-clip-text text-transparent">
            Roulette
          </span>
        </h1>

        <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
          An internal creative lab designed to help the team generate structured
          briefs and visual concepts for social media content featuring our
          mascot sprite.
        </p>
      </div>
    </section>
  );
}
