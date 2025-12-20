// src/lib/games.ts
export type GameMeta = {
  slug: string;       // used in URL: https://meaningful.games/[slug]
  title: string;
  tagline: string;
  description: string;
  thumbnail: string;
  playUrl: string;    // where the game actually lives (subdomain / external)
  embedUrl?: string;  // if different from playUrl, for iframe embedding
  tech?: string[];
  status?: "live" | "coming-soon" | "prototype";
};

export const games: GameMeta[] = [
  {
    slug: "geometrica",
    title: "Geometrica",
    tagline: "A twin-stick, neon bullet hell about flow and focus.",
    description:
      "Dodge, weave, and lean into the chaos. Powerups, multipliers, and a score attack loop designed to get you into a meaningful flow state.",
    thumbnail: "https://github.com/LibertyCap10/meaningful-games-portal/blob/master/src/lib/assets/geometrica.png?raw=true",
    playUrl: "https://geometrica-six.vercel.app",
    embedUrl: "https://geometrica-six.vercel.app",
    tech: ["Sveltekit", "Vite"],
    status: "live"
  },
  {
    slug: "ai-lab",
    title: "AI Lab Game",
    tagline: "Ship safe AI agents under pressure.",
    description:
      "Investigate telemetry, artifacts, and evals to decide whether to ship or scrap. A narrative sandbox about responsible AI engineering.",
    thumbnail: "https://github.com/LibertyCap10/meaningful-games-portal/blob/master/src/lib/assets/ai-lab.png?raw=true",
    playUrl: "https://ai-lab-game.vercel.app",
    embedUrl: "https://ai-lab-game.vercel.app",
    tech: ["React", "Pixi.js", "Next.js", "Python"],
    status: "coming-soon"
  }
];
