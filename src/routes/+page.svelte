<script lang="ts">
  import { games } from "$lib/games";

  const featuredGame = games[0];
</script>

<section class="home-root">
  <div class="home-hero">
    <!-- Left: main marquee card -->
    <div class="home-hero-left">
      <div class="marquee-card">
        <div class="marquee-pill">
          <span class="marquee-pill-dot"></span>
          <span>Insert coin · press start</span>
        </div>

        <h1 class="marquee-title">
          Custom
          <span>arcade games</span>
          for people who like their play
          <span>to mean something</span>.
        </h1>

        <p class="marquee-subtitle">
          meaningful.games is a cozy little cabinet of browser-based experiments that all
          have one thing in common — they aren't rotting your brain while you’re having fun.
        </p>

        <div class="marquee-actions">
          <a
            href={featuredGame ? `/${featuredGame.slug}` : "#featured"}
            class="btn-primary"
          >
            Featured game
          </a>
          <a href="/games" class="btn-ghost">Browse all games</a>
        </div>
      </div>
    </div>

    <!-- Right: single Featured game -->
    <aside class="home-hero-right" id="featured" aria-label="Featured game">
      <div class="home-section-header">
        <h2 class="home-section-title">Featured</h2>
        <p class="home-section-sub">A spotlight from the cabinet.</p>
      </div>

      <div class="mt-3">
        {#if featuredGame}
          <a href={`/${featuredGame.slug}`} class="now-playing-card block">
            <p class="now-playing-label">Now playing</p>

            <div class="mt-3 library-thumb">
              {#if featuredGame.thumbnail}
                <img
                  src={featuredGame.thumbnail}
                  alt={featuredGame.title}
                  loading="lazy"
                />
              {:else}
                <div class="thumb-fallback">
                  {featuredGame.title.slice(0, 1)}
                </div>
              {/if}

              {#if featuredGame.status}
                <span class="library-status">{featuredGame.status}</span>
              {/if}
            </div>

            <div class="library-body mt-3">
              <p class="now-playing-title">{featuredGame.title}</p>
              <p class="now-playing-tagline">{featuredGame.tagline}</p>

              {#if featuredGame.tech?.length}
                <div class="library-meta-row mt-2">
                  {#each featuredGame.tech as tech}
                    <span>{tech}</span>
                  {/each}
                </div>
              {/if}
            </div>
          </a>
        {:else}
          <div class="now-playing-card">
            <p class="now-playing-label">Now playing</p>
            <p class="now-playing-title mt-2">No games yet</p>
            <p class="now-playing-tagline mt-1">
              As soon as you add your first title, it’ll light up here.
            </p>
          </div>
        {/if}
      </div>
    </aside>
  </div>

  <!-- FULL LIBRARY GRID (homepage preview) -->
  <section id="library" class="library-section" aria-label="All games">
    <div class="home-section-header">
      <h2 class="home-section-title">All titles</h2>
      <div class="flex items-center gap-3">
        <p class="home-section-sub">
          {games.length} {games.length === 1 ? "game" : "games"} · <a href="/games" class="link-subtle">view all games</a>
        </p>
      </div>
    </div>

    <div class="library-grid">
      {#each games as game}
        <a href={`/${game.slug}`} class="library-card">
          <div class="library-thumb">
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

          <div class="library-body">
            <p class="library-title">{game.title}</p>
            <p class="library-tagline">{game.tagline}</p>

            {#if game.tech?.length}
              <div class="library-meta-row">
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
</section>
