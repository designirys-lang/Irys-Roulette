"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Bot, User, Wand2, RotateCcw } from "lucide-react";
import { GlowingCard } from "@/components/ui/glowing-card";
import { RainbowButton } from "@/components/ui/rainbow-button";
import { CopyButton } from "@/components/ui/copy-button";
import {
  createInitialConversation,
  processUserAction,
  generateFinalPromptFromConversation,
  type ConversationState,
  type ChatOption,
} from "@/lib/mock-data";

// ─── Option chip component ──────────────────────────────────

function OptionChip({
  option,
  selected,
  disabled,
  onSelect,
}: {
  option: ChatOption;
  selected: boolean;
  disabled: boolean;
  onSelect: (id: string) => void;
}) {
  return (
    <button
      onClick={() => !disabled && onSelect(option.id)}
      disabled={disabled}
      className={`w-full rounded-lg border p-3 text-left transition-all duration-200 ${
        selected
          ? "border-accent bg-accent/10 ring-1 ring-accent/30"
          : disabled
          ? "border-border/30 bg-muted/30 opacity-50"
          : "border-border bg-muted/50 hover:border-accent/50 hover:bg-accent/5 cursor-pointer"
      }`}
    >
      <p className="text-sm font-medium text-foreground">{option.label}</p>
      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
        {option.description}
      </p>
    </button>
  );
}

// ─── Chat message component ────────────────────────────────

function ChatBubble({
  message,
  onSelectOption,
}: {
  message: ConversationState["messages"][number];
  onSelectOption: (optionId: string) => void;
}) {
  const isAssistant = message.role === "assistant";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex gap-3 ${isAssistant ? "" : "flex-row-reverse"}`}
    >
      {/* Avatar */}
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
          isAssistant
            ? "bg-accent/15 text-accent"
            : "bg-accent-secondary/15 text-accent-secondary"
        }`}
      >
        {isAssistant ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
      </div>

      <div className={`max-w-[85%] space-y-3 ${isAssistant ? "" : "flex flex-col items-end"}`}>
        {/* Text content */}
        <div
          className={`rounded-xl px-4 py-3 text-sm leading-relaxed ${
            isAssistant
              ? "bg-muted text-foreground"
              : "bg-accent/15 text-foreground"
          }`}
        >
          {message.content.split("\n").map((line, i) => (
            <span key={i}>
              {line.startsWith("**") ? (
                <strong className="text-foreground">{line.replace(/\*\*/g, "")}</strong>
              ) : line.startsWith("- ") ? (
                <span className="block pl-2 text-muted-foreground">{line}</span>
              ) : (
                line
              )}
              {i < message.content.split("\n").length - 1 && <br />}
            </span>
          ))}
        </div>

        {/* Option chips */}
        {message.options && message.options.length > 0 && (
          <div className="flex w-full flex-col gap-2">
            {message.options.map((opt) => (
              <OptionChip
                key={opt.id}
                option={opt}
                selected={message.selectedOptionId === opt.id}
                disabled={!!message.selectedOptionId}
                onSelect={onSelectOption}
              />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ─── Main AI Assistant ──────────────────────────────────────

export function AIAssistant() {
  const [state, setState] = useState<ConversationState | null>(null);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [finalPrompt, setFinalPrompt] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Defer random initial conversation to client to avoid hydration mismatch
  useEffect(() => {
    setState(createInitialConversation());
  }, []);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [state?.messages, scrollToBottom]);

  // Auto-generate prompt when conversation reaches "ready" phase
  useEffect(() => {
    if (state?.phase === "ready") {
      setFinalPrompt(generateFinalPromptFromConversation(state));
    }
  }, [state]);

  const handleOptionSelect = (optionId: string) => {
    setIsTyping(true);
    // Brief delay for natural feel
    setTimeout(() => {
      setState((prev) => prev ? processUserAction(prev, undefined, optionId) : prev);
      setIsTyping(false);
    }, 500);
  };

  const handleSend = () => {
    if (!input.trim() || isTyping) return;
    const text = input.trim();
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      setState((prev) => prev ? processUserAction(prev, text) : prev);
      setIsTyping(false);
    }, 600 + Math.random() * 400);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleGeneratePrompt = () => {
    if (state) setFinalPrompt(generateFinalPromptFromConversation(state));
  };

  const handleStartOver = () => {
    setState(createInitialConversation());
    setFinalPrompt("");
  };

  return (
    <section id="assistant" className="relative scroll-mt-20 px-6 py-16">
      {/* Subtle mint ambient glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-20 top-1/3 h-72 w-72 rounded-full bg-accent/[0.03] blur-[100px]" />
      </div>
      <div className="relative mx-auto max-w-7xl">
        {/* Section header */}
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold md:text-4xl">
            <span className="text-foreground">AI Brief </span>
            <span className="bg-gradient-to-r from-accent to-accent/60 bg-clip-text text-transparent">Assistant</span>
          </h2>
          <p className="mx-auto max-w-xl text-muted-foreground">
            Pick an idea, refine it through conversation, and generate a
            structured prompt for Higgfield.
          </p>
        </div>

        {/* Two-column layout */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Left: Chat */}
          <GlowingCard glow blur={4} spread={30}>
            <div className="flex h-[560px] flex-col">
              {/* Header */}
              <div className="mb-3 flex items-center justify-between border-b border-border/30 pb-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Bot className="h-4 w-4 text-accent" />
                  Creative Brief Chat
                </div>
                <button
                  onClick={handleStartOver}
                  className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  title="Start over"
                >
                  <RotateCcw className="h-3 w-3" />
                  New session
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 space-y-4 overflow-y-auto pr-2">
                <AnimatePresence initial={false}>
                  {(state?.messages ?? []).map((msg) => (
                    <ChatBubble
                      key={msg.id}
                      message={msg}
                      onSelectOption={handleOptionSelect}
                    />
                  ))}
                </AnimatePresence>

                {/* Typing indicator */}
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/15">
                      <Bot className="h-4 w-4 text-accent" />
                    </div>
                    <div className="flex gap-1 rounded-xl bg-muted px-4 py-3">
                      <span className="inline-block h-2 w-2 animate-bounce rounded-full bg-muted-foreground/40 [animation-delay:0ms]" />
                      <span className="inline-block h-2 w-2 animate-bounce rounded-full bg-muted-foreground/40 [animation-delay:150ms]" />
                      <span className="inline-block h-2 w-2 animate-bounce rounded-full bg-muted-foreground/40 [animation-delay:300ms]" />
                    </div>
                  </motion.div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="mt-3 flex gap-2 border-t border-border/30 pt-3">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={
                    state?.phase === "idea_presented"
                      ? "Pick an idea above, or type your own concept..."
                      : state?.phase === "ready"
                      ? "Prompt generated! Add more detail or start over..."
                      : "Describe your vision, adjust the mood, add details..."
                  }
                  className="flex-1 rounded-xl border border-border bg-muted/50 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none transition-colors focus:border-accent/50 focus:ring-1 focus:ring-accent/20"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isTyping}
                  className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground transition-all hover:bg-accent/80 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </GlowingCard>

          {/* Right: Final Prompt Output */}
          <GlowingCard glow blur={4} spread={30}>
            <div className="flex h-[560px] flex-col">
              <div className="mb-3 flex items-center justify-between border-b border-border/30 pb-3">
                <h3 className="text-sm font-medium text-muted-foreground">
                  Final Prompt Output
                </h3>
                {finalPrompt && <CopyButton text={finalPrompt} />}
              </div>

              {finalPrompt ? (
                <div className="flex-1 overflow-y-auto rounded-lg bg-muted/30 p-4">
                  <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed text-muted-foreground">
                    {finalPrompt}
                  </pre>
                </div>
              ) : (
                <div className="flex flex-1 flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-muted/50">
                    <Wand2 className="h-8 w-8 text-muted-foreground/30" />
                  </div>
                  <p className="mb-2 font-medium text-muted-foreground/60">
                    No prompt generated yet
                  </p>
                  <p className="mb-6 max-w-xs text-sm text-muted-foreground/40">
                    Chat with the assistant to build your creative brief.
                    Pick an idea, refine it, then generate the final prompt.
                  </p>
                  {state?.selectedIdea && (
                    <RainbowButton onClick={handleGeneratePrompt}>
                      <Wand2 className="h-4 w-4" />
                      Generate Prompt
                    </RainbowButton>
                  )}
                </div>
              )}

              {finalPrompt && (
                <div className="mt-3 flex justify-end gap-2">
                  <button
                    onClick={handleStartOver}
                    className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Start Over
                  </button>
                  <RainbowButton onClick={handleGeneratePrompt}>
                    <Wand2 className="h-4 w-4" />
                    Regenerate
                  </RainbowButton>
                </div>
              )}
            </div>
          </GlowingCard>
        </div>
      </div>
    </section>
  );
}
