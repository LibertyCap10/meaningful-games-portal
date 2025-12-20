<script lang="ts">
  import { onMount } from "svelte";

  let deferredPrompt: any = null;
  let canInstall = false;
  let dismissed = false;

  const LS_KEY = "pwa_install_banner_dismissed_v1";

  function isStandalone() {
    // Android/Chrome/Edge
    const mql = window.matchMedia?.("(display-mode: standalone)")?.matches;
    // iOS Safari
    const iosStandalone = (navigator as any).standalone === true;
    return !!mql || !!iosStandalone;
  }

  onMount(() => {
    // If already installed OR user dismissed, don't show
    dismissed = localStorage.getItem(LS_KEY) === "1";
    if (dismissed) return;
    if (isStandalone()) return;

    // Capture the install prompt event (Chrome/Edge/Android)
    const handler = (e: Event) => {
      e.preventDefault();
      deferredPrompt = e;
      canInstall = true;
    };

    window.addEventListener("beforeinstallprompt", handler as any);

    // If installed while banner visible, hide it
    window.addEventListener("appinstalled", () => {
      canInstall = false;
      deferredPrompt = null;
    });

    return () => window.removeEventListener("beforeinstallprompt", handler as any);
  });

  async function install() {
    if (!deferredPrompt) return;

    // Must be triggered by a user click
    deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice?.catch(() => null);

    // Regardless of outcome, clear it (browser usually only allows once)
    deferredPrompt = null;
    canInstall = false;

    // Optional: if they said "no", you can still keep banner hidden for sanity
    // if (choice?.outcome !== "accepted") dismiss();
  }

  function dismiss() {
    localStorage.setItem(LS_KEY, "1");
    dismissed = true;
  }
</script>

{#if canInstall && !dismissed}
  <div class="pwa-banner" role="region" aria-label="Install app banner">
    <div class="pwa-banner__inner">
      <div class="pwa-banner__text">
        <strong>Install this app</strong>
        <span>Get a faster, full-screen experience. Works offline.</span>
      </div>

      <div class="pwa-banner__actions">
        <button class="pwa-btn" type="button" on:click={install}>
          Install
        </button>
        <button class="pwa-btn pwa-btn--ghost" type="button" on:click={dismiss} aria-label="Dismiss">
          ✕
        </button>
      </div>
    </div>
  </div>
{/if}

<style>
  .pwa-banner {
    position: sticky;
    top: 0;
    z-index: 50;
    backdrop-filter: blur(8px);
    border-bottom: 1px solid var(--border-soft);
    background: color-mix(in srgb, var(--bg-panel) 85%, transparent);
  }

  .pwa-banner__inner {
    max-width: 72rem;
    margin: 0 auto;
    padding: 0.6rem 0.8rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
  }

  .pwa-banner__text {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
    color: var(--fg-muted);
    font-size: 0.9rem;
  }

  .pwa-banner__actions {
    display: flex;
    gap: 0.5rem;
    align-items: center;
    flex-shrink: 0;
  }

  .pwa-btn {
    border: 1px solid var(--border-soft);
    background: var(--bg-panel-soft);
    color: var(--fg);
    padding: 0.45rem 0.7rem;
    border-radius: 999px;
    font-weight: 600;
    cursor: pointer;
  }

  .pwa-btn--ghost {
    background: transparent;
  }

  @media (max-width: 420px) {
    .pwa-banner__text span {
      display: none; /* keep it compact */
    }
  }
</style>
