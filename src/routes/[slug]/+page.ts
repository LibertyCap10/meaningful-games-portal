// src/routes/[slug]/+page.ts
import type { PageLoad } from "./$types";
import { games } from "$lib/games";
import { error } from "@sveltejs/kit";

export const load: PageLoad = ({ params }) => {
  const game = games.find((g) => g.slug === params.slug);
  if (!game) {
    // This will fall back to SvelteKit's 404 page
    throw error(404, "Game not found");
  }
  return { game };
};
