<script lang="ts">
  import "../app.css";
  import { page } from "$app/stores";
  import PwaInstallBanner from "$lib/components/PwaInstallBanner.svelte";

    import { onMount } from "svelte";

  onMount(async () => {
    if ("serviceWorker" in navigator) {
      try {
        await navigator.serviceWorker.register("/service-worker.js");
      } catch (err) {
        console.warn("SW registration failed", err);
      }
    }
  });

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/games", label: "Cabinet" },
    { href: "/about", label: "About" }
  ];

  const isActive = (path: string, current: string) => {
    if (path === "/") return current === "/";
    return current.startsWith(path);
  };
</script>

<div class="app-shell">
  <div class="app-bg-radial"></div>
  <div class="app-bg-grid"></div>

  <div class="app-shell-inner">
    <!-- PWA banner should live ABOVE the header so it feels like site chrome,
         and doesn't push your page content in weird ways. -->
    <div class="app-pwa-banner-slot">
      <PwaInstallBanner />
    </div>

    <header class="app-header">
      <div class="app-header-inner">
        <a href="/" class="app-logo-link">
          <div class="app-logo-mark">
            <svg
              width="1024"
              height="1024"
              viewBox="-30 0 260 200"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g fill="none" stroke="#D4AF37" stroke-width="4">
                <circle cx="100" cy="100" r="60" />
                <circle cx="40" cy="100" r="60" />
                <circle cx="160" cy="100" r="60" />
                <circle cx="70" cy="48.04" r="60" />
                <circle cx="130" cy="48.04" r="60" />
                <circle cx="70" cy="151.96" r="60" />
                <circle cx="130" cy="151.96" r="60" />
              </g>
            </svg>
          </div>

          <div class="app-logo-text">
            <span class="app-logo-label">meaningful</span>
            <span class="app-logo-main">.games</span>
          </div>
        </a>

        <nav class="app-nav" aria-label="Main navigation">
          {#each navLinks as link}
            <a
              href={link.href}
              class={`app-nav-link ${
                isActive(link.href, $page.url.pathname)
                  ? "app-nav-link--active"
                  : ""
              }`}
            >
              {link.label}
            </a>
          {/each}
        </nav>
      </div>
    </header>

    <div class="app-main-wrap">
      <main class="app-main">
        <slot />
      </main>
    </div>

    <footer class="app-footer">
      <div class="app-footer-inner">
        <span>© {new Date().getFullYear()} meaningful.games</span>
        <span>One cabinet · many games</span>
      </div>
    </footer>
  </div>
</div>
