# 🎮 meaningful.games — Portal

**One cabinet, many engines. A unified front-end for browser-based games.**

The **meaningful.games Portal** is a SvelteKit-powered storefront that aggregates independent browser-playable titles—each living in its own repository, stack, and deployment pipeline.

This repo focuses exclusively on:

* 🚀 The **Portal UI / shell**
* 🎨 The **brand aesthetic & arcade “cabinet” concept**
* 🔗 Routing to standalone games via `<slug>` pages
* 🖼 Embeds, metadata, and thumbnails
* 🧱 A flexible system for infinite expansion

Games may be written in **React, Svelte, Pixi, Unity WebGL, Godot exports, custom engines, or vanilla JS**—as long as they can run inside the browser and be linked or embedded.

---

## 🧱 Architecture Overview

```
/src
  /lib
    games.ts       # Source-of-truth registry for all titles
  /routes
    +page.svelte   # Homepage (featured game + latest library)
    /about
    /games         # All-games grid
    /[slug]        # Dynamic game detail + embed
```

There are **no monorepo constraints**. The Portal does *not* import the code of external games. Instead, each game entry contains:

```ts
{
  slug: "ai-lab",
  title: "AI Lab",
  tagline: "RAG Architecture + LLM Fine-Tuning Sandbox",
  thumbnail: "/images/games/ai-lab.png",
  playUrl: "https://ai-lab.example.com",
  embedUrl: "https://ai-lab.example.com/embed",
  tech: ["React", "Vite", "FastAPI"],
  status: "live"
}
```

The portal is just **the front door.**

---

## 🎨 Design Philosophy

The UI intentionally feels like a **futuristic arcade cabinet**:

* 🟦 **Neon cyan & orange accents**
* 🟥 Pixel-adjacent typography (`Press Start 2P`)
* 🕹 “Cabinet framing” around the screen
* ⭐ Featured game callouts
* 🔳 Scrollable rows + full library grids

Every visual style lives in `app.css`, enabling **theme swapping and experimental palettes.**

---

## 🕹 Adding a New Game

Edit:

**`src/lib/games.ts`**

```ts
export const games = [
  {
    slug: "geometrica",
    title: "Geometrica",
    tagline: "Arcade twin-stick bullet ballet",
    status: "live",
    tech: ["PixiJS", "SvelteKit"],
    playUrl: "https://geometrica.example.com",
    embedUrl: "https://geometrica.example.com/embed",
    thumbnail: "/images/games/geometrica.png"
  },
  // add yours…
]
```

Then place a matching thumbnail in:

```
static/images/games/<slug>.png
```

Done.

The `[slug]` page automatically resolves everything else.

---

## 🧩 Why Separate Repositories?

Because games deserve creative autonomy:

* Independent **deploy targets**
* Independent **build tools**
* Independent **versioning + CI/CD**
* Independent **experimentation**

The Portal remains clean—no framework inheritance problems, no dependency collisions.

---

## 📺 Embedded Play

If a game supports embedding, we display:

* A large responsive **iframe**
* Fullscreen allowance
* Gamepad / keyboard support where applicable

Otherwise, the Portal gracefully links out.

---

## 🛠️ Local Development

```bash
pnpm install
pnpm dev
```

Then visit:

```
http://localhost:5173
```

Ensure thumbnails exist or fallback graphics will kick in.

---

## 🚀 Deploying

The Portal has **zero server dependencies**. Just deploy as a static output:

```bash
pnpm build
pnpm preview
```

Typical targets:

* Vercel
* Netlify
* Cloudflare Pages
* Static S3 hosting

---

## 🧪 Technology Choices

* **SvelteKit** — elegant routing & lightweight UI
* **Tailwind CSS v4** — design tokens + utility styling
* **Press Start 2P** — retro electronic energy
* **TypeScript** — safety across game metadata

No runtime surprises.

---

## 🧭 Roadmap

### Confirmed

* 🎚 Cabinet themes (color swaps, CRT scanline mode)
* 🏆 Achievements that span multiple games
* 🧠 Player profiles
* 📊 Session tracking
* 📡 Usage analytics by game

### Experimental

* 🪐 AI-layer recommendations (“play next”)
* 🔄 Local game-version diffs
* 🕸 P2P shared scoreboards

---

## 📜 License

MIT for the Portal.
Individual game licenses vary by repo.

---

## 🏁 Final Word

This project is designed for creative longevity.
Games evolve. Codebases change. Frameworks come and go.

But the Portal remains:

> **A cabinet that never dies — a home for meaningful play.**


