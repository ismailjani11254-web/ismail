export type FeaturedCategory = "Game" | "Utility" | "Creative" | "Learning";

export type FeaturedItem = {
  id: string;
  title: string;
  category: FeaturedCategory;
  summary: string;
  iconSrc: string;
  accent: string;
  href: string;
};

export const featuredItems: FeaturedItem[] = [
  {
    id: "pulse-runner",
    title: "Pulse Runner",
    category: "Game",
    summary: "Neon sprinting with rhythm-based boosts and tight time trials.",
    iconSrc: "/featured/pulse-runner.svg",
    accent: "#22D3EE",
    href: "#pulse-runner",
  },
  {
    id: "nebula-notes",
    title: "Nebula Notes",
    category: "Utility",
    summary: "A fast, offline-first notes app with smart tags and sync.",
    iconSrc: "/featured/nebula-notes.svg",
    accent: "#A78BFA",
    href: "#nebula-notes",
  },
  {
    id: "lumen-lens",
    title: "Lumen Lens",
    category: "Creative",
    summary: "Capture, grade, and export presets with punchy film emulation.",
    iconSrc: "/featured/lumen-lens.svg",
    accent: "#F472B6",
    href: "#lumen-lens",
  },
  {
    id: "cipher-quest",
    title: "Cipher Quest",
    category: "Learning",
    summary: "A puzzle adventure that teaches real-world cryptography basics.",
    iconSrc: "/featured/cipher-quest.svg",
    accent: "#A3E635",
    href: "#cipher-quest",
  },
  {
    id: "signal-synth",
    title: "Signal Synth",
    category: "Creative",
    summary: "Modular synth playground with macros, arps, and instant share links.",
    iconSrc: "/featured/signal-synth.svg",
    accent: "#FB923C",
    href: "#signal-synth",
  },
  {
    id: "orbit-arcade",
    title: "Orbit Arcade",
    category: "Game",
    summary: "Physics-driven arcade loops with streak combos and boss waves.",
    iconSrc: "/featured/orbit-arcade.svg",
    accent: "#34D399",
    href: "#orbit-arcade",
  },
];
