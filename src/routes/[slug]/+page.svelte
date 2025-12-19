<script lang="ts">
  export let data;
  const { game } = data;
</script>

<section class="home-root game-detail-root">
  <div class="game-detail-layout">
    <!-- Left column -->
    <div class="game-detail-left">
      <div class="game-detail-hero">
        {#if game.thumbnail}
          <img src={game.thumbnail} alt={game.title} loading="lazy" />
        {:else}
          <div class="thumb-fallback">
            {game.title.slice(0, 1)}
          </div>
        {/if}
      </div>

      <div class="space-y-2">
        <h1 class="game-detail-title">{game.title}</h1>
        <p class="game-detail-tagline">{game.tagline}</p>
      </div>

      <p class="game-detail-description">{game.description}</p>

      <div class="game-detail-meta-row">
        {#if game.tech?.length}
          <div class="tech-pill-row">
            {#each game.tech as tech}
              <span class="tech-pill">{tech}</span>
            {/each}
          </div>
        {/if}

        {#if game.status}
          <span class="game-detail-status-pill">
            {game.status === "live" ? "Available to play" : game.status}
          </span>
        {/if}
      </div>

      <div class="game-detail-buttons">
        {#if game.playUrl}
          <a
            href={game.playUrl}
            target="_blank"
            rel="noreferrer"
            class="btn-primary-sm"
          >
            Open in new tab
          </a>
        {/if}
        <a href="/" class="btn-outline-sm">Back to cabinet</a>
      </div>
    </div>

    <!-- Right column -->
    <div class="game-detail-right">
      {#if game.embedUrl}
        <div class="space-y-2">
          <div class="game-embed-label-row">
            <span>Embedded play</span>
            <span>For best experience, try fullscreen.</span>
          </div>
          <div class="game-embed-frame">
            <iframe
              src={game.embedUrl}
              class="h-full w-full"
              loading="lazy"
              allow="fullscreen; gamepad; xr-spatial-tracking"
              title={`Embedded play for ${game.title}`}
            ></iframe>
          </div>
        </div>
      {:else}
        <div class="game-embed-panel">
          This title doesn’t support embedded play yet. Use
          {#if game.playUrl}
            <a href={game.playUrl} class="link-subtle">the external link</a>
          {:else}
            the external deployment
          {/if}
          to open it.
        </div>
      {/if}

      <div class="game-about-panel">
        <p class="game-about-title">About this build</p>
        <p>
          This game lives in its own repository and deployment target. The
          meaningful.games cabinet simply embeds or links it from here, so you
          can iterate on the experience without touching the hub.
        </p>
        {#if game.playUrl}
          <p class="mt-2">
            Direct URL:
            <code class="code-pill">{game.playUrl}</code>
          </p>
        {/if}
      </div>
    </div>
  </div>
</section>
