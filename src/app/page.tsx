import { Navigation } from "@/components/sections/navigation";
import { Hero } from "@/components/sections/hero";
import { IdeaGenerator } from "@/components/sections/idea-generator";
import { ColorPaletteGenerator } from "@/components/sections/color-palette";
import { AIAssistant } from "@/components/sections/ai-assistant";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background">
      <Navigation />
      <main className="relative z-10">
        <Hero />
        <div className="space-y-8">
          <IdeaGenerator />
          <div className="mx-auto max-w-7xl px-6">
            <hr />
          </div>
          <ColorPaletteGenerator />
          <div className="mx-auto max-w-7xl px-6">
            <hr />
          </div>
          <AIAssistant />
        </div>
        {/* Footer */}
        <footer className="relative py-10 text-center">
          <div className="mx-auto max-w-7xl px-6">
            <hr className="mb-8" />
          </div>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground/50">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent/30" />
            Irys Roulette — Internal Creative Tool
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent/30" />
          </div>
        </footer>
      </main>
    </div>
  );
}
