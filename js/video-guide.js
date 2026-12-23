/**
 * Inside Languages — Interactive Video Hub & Companion Study Guides
 * Progressive enhancement over pre-rendered static SEO/AI-indexable HTML:
 * - Privacy-first click-to-play YouTube embeds (youtube-nocookie.com)
 * - Clickable chapter timestamp jumps directly into the embedded player
 * - Revealable practice translations for active recall (e.g., Virtual Drive)
 * - Synced with window.IL_SHELL trilingual language switcher (EN / RU / ES)
 */
(() => {
  function mountYouTubeEmbed(player, startSec = 0) {
    if (!player) return;
    const videoId = player.getAttribute("data-video-id");
    if (!videoId) return;
    const title = player.getAttribute("data-video-title") || "Inside Languages YouTube Lesson";
    const startParam = startSec > 0 ? `&start=${Math.floor(startSec)}` : "";

    window.IL_SHELL?.trackEvent("youtube_guide_play", {
      video_id: videoId,
      start_sec: Math.floor(startSec),
    });

    player.classList.add("is-playing");
    player.innerHTML = `<iframe
      src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0${startParam}"
      title="${title.replace(/"/g, "&quot;")}"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen></iframe>`;
  }

  function initPlayers() {
    document.querySelectorAll(".video-player[data-video-id]").forEach((player) => {
      if (player.dataset.vgBound) return;
      player.dataset.vgBound = "1";

      const activate = () => mountYouTubeEmbed(player, 0);
      player.addEventListener("click", activate, { once: true });
      player.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate();
        }
      });
    });
  }

  function initChapterJumps() {
    document.querySelectorAll("[data-seek-video]").forEach((link) => {
      link.addEventListener("click", (e) => {
        const targetId = link.getAttribute("data-seek-target") || "guide-video-player";
        const player = document.getElementById(targetId);
        const sec = parseInt(link.getAttribute("data-seek-video") || "0", 10);
        if (!player || Number.isNaN(sec)) return;
        e.preventDefault();
        mountYouTubeEmbed(player, sec);
        player.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
  }

  function initRevealToggles() {
    document.querySelectorAll("[data-reveal-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-reveal-toggle");
        const target = targetId ? document.getElementById(targetId) : null;
        if (!target) return;
        const nextHidden = !target.hidden;
        target.hidden = nextHidden;
        btn.setAttribute("aria-expanded", String(!nextHidden));
        const showLabel = btn.getAttribute("data-label-show") || "Show answer";
        const hideLabel = btn.getAttribute("data-label-hide") || "Hide answer";
        btn.textContent = nextHidden ? showLabel : hideLabel;
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initPlayers();
    initChapterJumps();
    initRevealToggles();
  });
})();
