<script lang="ts">
  import { games } from "$lib/games";
</script>

<section class="home-root games-root">
  <header class="games-header">
    <div>
      <h1 class="games-title">All games</h1>
      <p class="games-subtitle">
        {games.length} {games.length === 1 ? "title" : "titles"} · each living in its own repo.
      </p>
    </div>
    <a href="/" class="btn-ghost">Back to Home</a>
  </header>

  <div class="games-grid">
    {#each games as game}
      <a href={`/${game.slug}`} class="games-card">
        <div class="games-thumb library-thumb">
          {#if game.thumbnail}
            <img src={game.thumbnail} alt={game.title} loading="lazy" />
          {:else}
            <div class="thumb-fallback">
              {game.title.slice(0, 1)}
            </div>
          {/if}

          {#if game.status}
            <span class="library-status">{game.status}</span>
          {/if}
        </div>

        <div class="games-body">
          <div>
            <p class="games-card-title">{game.title}</p>
            <p class="games-card-tagline">{game.tagline}</p>
          </div>

          {#if game.description}
            <p class="games-card-description">
              {game.description}
            </p>
          {/if}

          {#if game.tech?.length}
            <div class="games-meta-row">
              {#each game.tech as tech}
                <span>{tech}</span>
              {/each}
            </div>
          {/if}
        </div>
      </a>
    {/each}
  </div>
</section>
