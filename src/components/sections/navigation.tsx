"use client";

import { Palette, MessageSquare, Dices } from "lucide-react";
import { Logo } from "@/components/ui/logo";

const navLinks = [
  { label: "Spin the Idea Wheel", href: "#ideas", icon: Dices },
  { label: "Generate Color Palette", href: "#palette", icon: Palette },
  { label: "Generate Prompt", href: "#assistant", icon: MessageSquare },
];

export function Navigation() {
  return (
    <nav className="sticky top-0 z-50 border-b border-accent/[0.08] bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 text-lg font-bold text-foreground">
          <Logo size={32} />
          <span>
            Irys{" "}
            <span className="bg-gradient-to-r from-accent to-accent/70 bg-clip-text text-transparent">Roulette</span>
          </span>
        </a>

        {/* Links — hidden on mobile, shown on md+ */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent/[0.06] hover:text-accent"
            >
              <link.icon className="h-4 w-4" />
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile — icon-only nav */}
        <div className="flex items-center gap-2 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent/[0.06] hover:text-accent"
              title={link.label}
            >
              <link.icon className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
