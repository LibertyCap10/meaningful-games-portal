<script lang="ts">
  import "../app.css";
  import { page } from "$app/stores";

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
    <header class="app-header">
      <div class="app-header-inner">
        <a href="/" class="app-logo-link">
          <div class="app-logo-mark">
            <span class="app-logo-mark-text">M</span>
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
