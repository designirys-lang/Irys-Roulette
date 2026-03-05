// ============================================================
// MOCK DATA & GENERATORS
// ============================================================
// Replace internals with real API calls when connecting to
// Claude / Higgfield. Each function has inline migration notes.
// ============================================================

export interface Idea {
  id: string;
  title: string;
  description: string;
  trendAngle: string;
  emotionalHook: string;
}

export interface PaletteColor {
  hex: string;
  name: string;
}

// ─── Chat types ─────────────────────────────────────────────

export type MessageRole = "user" | "assistant";

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  /** Selectable option chips attached to an assistant message */
  options?: ChatOption[];
  /** Which option the user selected (by id) */
  selectedOptionId?: string;
}

export interface ChatOption {
  id: string;
  label: string;
  description: string;
}

/**
 * Conversation phase — drives the structured flow:
 * 1. greeting → present 3 idea options
 * 2. idea_presented → user picks one
 * 3. idea_selected → AI expands with variations / refinements
 * 4. refining → back-and-forth refinement
 * 5. ready → final prompt can be generated
 */
export type ConversationPhase =
  | "greeting"
  | "idea_presented"
  | "idea_selected"
  | "refining"
  | "ready";

export interface ConversationState {
  phase: ConversationPhase;
  messages: ChatMessage[];
  selectedIdea: ChatOption | null;
  refinements: string[];
  /** Accumulated context used to build the final prompt */
  context: {
    chosenConcept: string;
    visualDirection: string;
    mood: string;
    trendAngle: string;
    additionalNotes: string[];
  };
}

// ─── Idea Pool (for top-level generator) ────────────────────

const ideaPool: Omit<Idea, "id">[] = [
  {
    title: "Monday Motivation Sprite",
    description:
      "Sprite dragging itself to a tiny desk with an oversized coffee mug, looking exhausted but determined.",
    trendAngle: "Relatable Monday morning struggle content — universal appeal",
    emotionalHook: "Everyone hates Mondays. Sprite does too, but it shows up anyway.",
  },
  {
    title: "Hot Girl Walk Sprite",
    description:
      "Sprite in trendy sunglasses and airpods power-walking through a miniature city park.",
    trendAngle: "Hot Girl Walk TikTok trend crossover — fitness meets cuteness",
    emotionalHook: "Main character energy in a tiny, adorable body.",
  },
  {
    title: "Doomscroll Sprite",
    description:
      "Sprite lying upside down on a couch with a tiny phone, eyes glazed, surrounded by snack wrappers.",
    trendAngle: "Doomscrolling culture — Gen Z screen time awareness",
    emotionalHook: "We feel seen. We feel called out. We love it.",
  },
  {
    title: "CEO of Napping",
    description:
      "Sprite in a tiny business suit passed out at a miniature boardroom table, post-lunch crash style.",
    trendAngle: "Corporate humor / quiet quitting vibes",
    emotionalHook: "The gap between professional and personal mood is comedy gold.",
  },
  {
    title: "Festival Season Sprite",
    description:
      "Sprite covered in glitter with flower crown and tiny LED bracelet, dancing under confetti.",
    trendAngle: "Festival / Coachella season trend cycle",
    emotionalHook: "FOMO-inducing cuteness that makes people want to share.",
  },
  {
    title: "Gym Bro Sprite",
    description:
      "Sprite trying to bench press a dumbbell twice its size, shaking with effort, sweatband on.",
    trendAngle: "New Year gym culture / fitness meme content",
    emotionalHook: "Effort > results. The trying IS the charm.",
  },
  {
    title: "Sprite Goes Viral",
    description:
      "Sprite staring at its phone in shock as notification bubbles explode around it.",
    trendAngle: "Going viral reaction content — meta social media",
    emotionalHook: "The dream of internet fame, played out by a wide-eyed creature.",
  },
  {
    title: "Cottagecore Sprite",
    description:
      "Sprite in a tiny apron baking bread in a mushroom-shaped cottage, surrounded by wildflowers.",
    trendAngle: "Cottagecore aesthetic — slow living escapism",
    emotionalHook: "Escapist fantasy meets cozy comfort in adorable form.",
  },
  {
    title: "Tax Season Panic Sprite",
    description:
      "Sprite surrounded by stacks of tiny papers, calculator smoking, eyes spinning.",
    trendAngle: "Tax season / adulting struggle memes",
    emotionalHook: "Shared financial anxiety turned into comic relief.",
  },
  {
    title: "Sprite in its Healing Era",
    description:
      "Sprite meditating on a lily pad with crystals and a tiny journal, golden hour lighting.",
    trendAngle: "Healing era / mental health wellness trend",
    emotionalHook: "Self-care isn't just human. Even sprites need peace.",
  },
  {
    title: "GRWM Sprite",
    description:
      "Sprite in front of a tiny vanity mirror doing a Get Ready With Me routine with oversized makeup brushes.",
    trendAngle: "GRWM TikTok format — beauty community crossover",
    emotionalHook: "The ritual of getting ready is universally charming.",
  },
  {
    title: "Rain Day Sprite",
    description:
      "Sprite sitting on a window sill wrapped in a blanket, watching rain through the glass with a mug of tea.",
    trendAngle: "Rainy day aesthetic / lo-fi vibes content",
    emotionalHook: "Cozy introspection — the comfort of doing nothing.",
  },
];

// ─── Color Pool ─────────────────────────────────────────────

const colorNames: Record<string, string> = {
  "#52FFD6": "Irys Mint",
  "#1E9BDB": "Sprite Blue",
  "#3B82F6": "Ocean Blue",
  "#06B6D4": "Cyan Flash",
  "#F43F5E": "Rose Crush",
  "#F97316": "Sunset Orange",
  "#10B981": "Emerald Pop",
  "#EAB308": "Gold Rush",
  "#8B5CF6": "Lavender Storm",
  "#EC4899": "Hot Pink",
  "#14B8A6": "Teal Wave",
  "#6366F1": "Indigo Night",
  "#EF4444": "Red Alert",
  "#84CC16": "Lime Burst",
  "#0EA5E9": "Sky Spark",
  "#D946EF": "Fuchsia Glow",
  "#F59E0B": "Amber Flame",
  "#22D3EE": "Arctic Cyan",
  "#C084FC": "Soft Violet",
  "#FB923C": "Tangerine Dream",
};

// ─── Top-level generators ───────────────────────────────────

/**
 * Generate 3 random ideas from the pool.
 *
 * TO CONNECT TO REAL API:
 * ```ts
 * const res = await fetch("/api/generate-ideas", { method: "POST" });
 * return (await res.json()).ideas;
 * ```
 */
export function generateIdeas(): Idea[] {
  const shuffled = [...ideaPool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 3).map((idea, i) => ({
    ...idea,
    id: `idea-${Date.now()}-${i}`,
  }));
}

/**
 * Generate a palette of 5 random bold colors.
 *
 * TO CONNECT TO REAL API:
 * ```ts
 * const res = await fetch("/api/generate-palette", { method: "POST" });
 * return (await res.json()).colors;
 * ```
 */
export function generatePalette(): PaletteColor[] {
  const hexes = Object.keys(colorNames);
  const shuffled = [...hexes].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 5).map((hex) => ({
    hex,
    name: colorNames[hex],
  }));
}

// ─── Chatbot conversation engine ────────────────────────────

/**
 * Creates the initial conversation state with a welcome + 3 ideas.
 */
export function createInitialConversation(): ConversationState {
  const ideas = generateChatIdeas();

  return {
    phase: "idea_presented",
    messages: [
      {
        id: "welcome",
        role: "assistant",
        content:
          "Welcome! I'll help you build a creative brief for your next sprite post. Here are 3 concept ideas to start with — pick the one that resonates most:",
        options: ideas,
      },
    ],
    selectedIdea: null,
    refinements: [],
    context: {
      chosenConcept: "",
      visualDirection: "",
      mood: "",
      trendAngle: "",
      additionalNotes: [],
    },
  };
}

function generateChatIdeas(): ChatOption[] {
  const shuffled = [...ideaPool].sort(() => Math.random() - 0.5).slice(0, 3);
  return shuffled.map((idea, i) => ({
    id: `opt-${Date.now()}-${i}`,
    label: idea.title,
    description: idea.description,
  }));
}

/**
 * Process a user action (selecting an option or sending a message)
 * and return the updated conversation state.
 *
 * TO CONNECT TO REAL API:
 * Replace this function body with:
 * ```ts
 * const res = await fetch("/api/chat", {
 *   method: "POST",
 *   body: JSON.stringify({ state, userInput, selectedOptionId }),
 * });
 * return (await res.json()).state;
 * ```
 */
export function processUserAction(
  state: ConversationState,
  userInput?: string,
  selectedOptionId?: string
): ConversationState {
  const newMessages = [...state.messages];
  let newPhase = state.phase;
  let newContext = { ...state.context };
  let newSelectedIdea = state.selectedIdea;
  const newRefinements = [...state.refinements];

  // ── User selected an idea option ──
  if (selectedOptionId && state.phase === "idea_presented") {
    const lastMsg = newMessages[newMessages.length - 1];
    const selected = lastMsg.options?.find((o) => o.id === selectedOptionId);
    if (!selected) return state;

    // Mark selection on the message
    newMessages[newMessages.length - 1] = {
      ...lastMsg,
      selectedOptionId,
    };

    // User "message" showing their choice
    newMessages.push({
      id: `user-${Date.now()}`,
      role: "user",
      content: `I'll go with "${selected.label}"`,
    });

    newSelectedIdea = selected;
    newContext.chosenConcept = `${selected.label}: ${selected.description}`;
    newPhase = "idea_selected";

    // Expand with variations
    const variations = getExpansionOptions(selected.label);
    newMessages.push({
      id: `expand-${Date.now()}`,
      role: "assistant",
      content: `Great pick! "${selected.label}" has a lot of potential. Here are some directions we could take it — pick one to refine further, or tell me your own twist:`,
      options: variations,
    });

    return {
      ...state,
      phase: newPhase,
      messages: newMessages,
      selectedIdea: newSelectedIdea,
      context: newContext,
    };
  }

  // ── User selected a variation/refinement option ──
  if (selectedOptionId && state.phase === "idea_selected") {
    const lastMsg = newMessages[newMessages.length - 1];
    const selected = lastMsg.options?.find((o) => o.id === selectedOptionId);
    if (!selected) return state;

    newMessages[newMessages.length - 1] = {
      ...lastMsg,
      selectedOptionId,
    };

    newMessages.push({
      id: `user-${Date.now()}`,
      role: "user",
      content: `Let's go with "${selected.label}"`,
    });

    newRefinements.push(selected.description);
    newContext.visualDirection = selected.label;
    newContext.mood = selected.description;
    newPhase = "refining";

    newMessages.push({
      id: `refine-${Date.now()}`,
      role: "assistant",
      content: buildRefinementResponse(newSelectedIdea!, selected),
    });

    return {
      ...state,
      phase: newPhase,
      messages: newMessages,
      selectedIdea: newSelectedIdea,
      refinements: newRefinements,
      context: newContext,
    };
  }

  // ── User typed a free-text message ──
  if (userInput) {
    newMessages.push({
      id: `user-${Date.now()}`,
      role: "user",
      content: userInput,
    });

    const lower = userInput.toLowerCase();

    // Handle "new ideas" / "start over"
    if (lower.includes("new ideas") || lower.includes("start over") || lower.includes("different")) {
      const ideas = generateChatIdeas();
      newMessages.push({
        id: `newideas-${Date.now()}`,
        role: "assistant",
        content: "Sure, let's try something fresh! Here are 3 new concepts:",
        options: ideas,
      });
      return {
        ...createInitialConversation(),
        messages: newMessages,
        phase: "idea_presented",
      };
    }

    // Handle prompt generation request
    if (lower.includes("prompt") || lower.includes("generate") || lower.includes("final") || lower.includes("done")) {
      newPhase = "ready";
      newMessages.push({
        id: `ready-${Date.now()}`,
        role: "assistant",
        content:
          "Perfect! I've compiled everything into a structured Higgfield prompt. Check the panel on the right — you can copy it directly or keep refining here.",
      });

      return {
        ...state,
        phase: newPhase,
        messages: newMessages,
        context: newContext,
        refinements: newRefinements,
      };
    }

    // Contextual response based on phase
    newContext.additionalNotes.push(userInput);
    const response = getContextualResponse(state.phase, userInput, newSelectedIdea);
    newMessages.push({
      id: `resp-${Date.now()}`,
      role: "assistant",
      content: response,
    });

    if (state.phase === "idea_presented") {
      // If they typed instead of clicking, treat as refining
      newPhase = "refining";
    }

    return {
      ...state,
      phase: newPhase,
      messages: newMessages,
      context: newContext,
      refinements: newRefinements,
    };
  }

  return state;
}

// ─── Response generators ────────────────────────────────────

function getExpansionOptions(ideaTitle: string): ChatOption[] {
  const expansions: Record<string, ChatOption[]> = {};

  // Default expansions for any idea
  const defaults: ChatOption[] = [
    {
      id: `var-${Date.now()}-0`,
      label: "Dramatic & cinematic",
      description:
        "Bold lighting, strong shadows, hero-shot composition. Sprite as the main character in an epic moment.",
    },
    {
      id: `var-${Date.now()}-1`,
      label: "Cute & cozy",
      description:
        "Soft pastels, warm tones, rounded shapes. Sprite in a comforting, wholesome scenario that melts hearts.",
    },
    {
      id: `var-${Date.now()}-2`,
      label: "Chaotic & meme-worthy",
      description:
        "High energy, exaggerated expressions, absurd details. Built for screenshots and shares.",
    },
  ];

  // Some idea-specific overrides
  expansions["Monday Motivation Sprite"] = [
    {
      id: `var-${Date.now()}-0`,
      label: "Corporate chaos",
      description: "Tiny cubicle, sticky notes everywhere, coffee spilling — office disaster mode.",
    },
    {
      id: `var-${Date.now()}-1`,
      label: "Cozy morning ritual",
      description: "Warm sunrise, oversized mug, blanket cape — slow start to the week.",
    },
    {
      id: `var-${Date.now()}-2`,
      label: "Gym-to-desk pipeline",
      description: "Sprite in gym clothes at a desk, headband still on, pre-workout energy meets spreadsheets.",
    },
  ];

  expansions["Hot Girl Walk Sprite"] = [
    {
      id: `var-${Date.now()}-0`,
      label: "City runway",
      description: "Urban setting, crosswalk strut, city skyline background, street style fashion.",
    },
    {
      id: `var-${Date.now()}-1`,
      label: "Nature trail vibe",
      description: "Park path, morning light filtering through trees, earbuds in, zen mode.",
    },
    {
      id: `var-${Date.now()}-2`,
      label: "Mall power walk",
      description: "Shopping bags in both hands, determined expression, escalator as backdrop.",
    },
  ];

  return expansions[ideaTitle] || defaults;
}

function buildRefinementResponse(idea: ChatOption, direction: ChatOption): string {
  return `Here's how I see "${idea.label}" with the "${direction.label}" direction:

**Visual concept:** ${direction.description}

**Suggested elements:**
- Sprite front and center with expressive body language
- Background elements that reinforce the "${direction.label}" mood
- 2-3 small detail props that add story depth
- Color treatment that matches the emotional tone

**Next steps — you can:**
- Tell me about specific colors or props you want
- Ask me to adjust the mood or setting
- Say "generate prompt" when you're happy with the direction

What would you like to tweak?`;
}

function getContextualResponse(
  phase: ConversationPhase,
  input: string,
  selectedIdea: ChatOption | null
): string {
  const lower = input.toLowerCase();
  const ideaName = selectedIdea?.label || "your concept";

  if (lower.includes("color") || lower.includes("palette")) {
    return `For "${ideaName}", I'd suggest bold, saturated tones that pop on mobile feeds. Think vibrant contrasts — a primary accent color with a complementary background. The Color Palette section above can help you pick. Want me to factor specific colors into the prompt?`;
  }

  if (lower.includes("mood") || lower.includes("feeling") || lower.includes("emotion")) {
    return `The emotional hook is key for shareability. For "${ideaName}", we could lean into:\n\n- **Humor** — exaggerated expressions, absurd details\n- **Relatability** — "that's so me" moments\n- **Warmth** — cozy, feel-good vibes\n- **Aspiration** — main character energy\n\nWhich resonates? Or describe the feeling in your own words.`;
  }

  if (lower.includes("background") || lower.includes("setting") || lower.includes("scene")) {
    return `Good thinking on the setting! For "${ideaName}", the background should reinforce the story without competing with Sprite. I'll note your preferences for the final prompt. Any specific environment you're picturing?`;
  }

  if (lower.includes("prop") || lower.includes("detail") || lower.includes("accessory")) {
    return `Props and accessories are what make the scene feel lived-in. I've noted that detail — it'll be woven into the final prompt. Anything else you want to add or adjust?`;
  }

  if (phase === "refining") {
    return `Got it — I've added that to the brief context for "${ideaName}". Your notes will shape the final Higgfield prompt.\n\nKeep adding details, or say **"generate prompt"** when you're ready to see the final output.`;
  }

  return `Thanks for the input! I'm building context around "${ideaName}" with everything you share. The more detail you give me, the better the final prompt.\n\nFeel free to describe visuals, mood, colors, or props — or say **"generate prompt"** to see the result.`;
}

// ─── Final prompt generation from conversation context ──────

/**
 * Build the final Higgfield prompt from accumulated conversation data.
 *
 * TO CONNECT TO REAL API:
 * ```ts
 * const res = await fetch("/api/generate-prompt", {
 *   method: "POST",
 *   body: JSON.stringify({ conversationState }),
 * });
 * return (await res.json()).prompt;
 * ```
 */
export function generateFinalPromptFromConversation(
  state: ConversationState,
  colors?: PaletteColor[]
): string {
  const { context, selectedIdea, refinements } = state;

  const colorStr = colors
    ? colors.map((c) => `${c.name} (${c.hex})`).join(", ")
    : "Irys Mint (#52FFD6), Sprite Blue (#1E9BDB), Cyan Flash (#06B6D4), Rose Crush (#F43F5E), Gold Rush (#EAB308)";

  const concept = context.chosenConcept || selectedIdea?.description || "Sprite in a trendy social media scenario";
  const visual = context.visualDirection || "Bold, eye-catching composition";
  const mood = context.mood || "Relatable, shareable, engaging";
  const trend = context.trendAngle || "Current social media trends";
  const notes = context.additionalNotes.length > 0
    ? context.additionalNotes.map((n) => `- ${n}`).join("\n")
    : "- No additional notes";
  const refinementStr = refinements.length > 0
    ? refinements.map((r) => `- ${r}`).join("\n")
    : "";

  return `HIGGFIELD IMAGE GENERATION PROMPT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Character: Irys Sprite — a cute, round creature with large ears/horns and expressive eyes.

Concept: ${concept}

Visual Direction: ${visual}
${refinementStr ? `\nRefinements:\n${refinementStr}` : ""}

Color Palette: ${colorStr}

Style Direction:
- Clean digital illustration
- Bold, saturated colors
- High detail, centered composition
- Social media optimized (1:1 ratio)
- Kawaii-inspired, modern aesthetic
- Soft shadows, rounded forms
- Vibrant gradient background

Mood: ${mood}

Trend Context: ${trend}

User Notes:
${notes}

Output: High-resolution PNG, transparent background option, optimized for Instagram/TikTok/Twitter.`;
}

// Legacy — keep for backward compat if needed elsewhere
export function generateFinalPrompt(idea?: Idea, colors?: PaletteColor[]): string {
  const state = createInitialConversation();
  if (idea) {
    state.context.chosenConcept = `${idea.title}: ${idea.description}`;
    state.context.trendAngle = idea.trendAngle;
    state.context.mood = idea.emotionalHook;
  }
  return generateFinalPromptFromConversation(state, colors);
}
