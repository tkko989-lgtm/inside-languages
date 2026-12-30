/**
 * Inside Languages — Interactive Video Hub & Companion Study Guides (v20261230b)
 * Progressive enhancement over pre-rendered static SEO/AI-indexable HTML:
 * - Privacy-first click-to-play YouTube embeds (youtube-nocookie.com)
 * - Clickable chapter timestamp jumps directly into the embedded player
 * - Revealable practice translations for active recall (e.g., Virtual Drive)
 * - Full EN / RU / ES localization synced with window.IL_SHELL without interrupting playback
 */
(() => {
  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function pick(obj, lang) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[lang] || obj.en || "";
  }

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
      if (link.dataset.vgBound) return;
      link.dataset.vgBound = "1";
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
      if (btn.dataset.vgBound) return;
      btn.dataset.vgBound = "1";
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

  function renderHub(cfg, lang) {
    const grid = document.getElementById("vg-lessons-grid");
    if (grid && Array.isArray(cfg.lessons)) {
      const cards = grid.querySelectorAll(".video-feature");
      cfg.lessons.forEach((item, idx) => {
        const card = cards[idx];
        if (!card) return;
        const badge = card.querySelector(".video-badge");
        const titleLink = card.querySelector(".video-feature__title a");
        const desc = card.querySelector(".video-feature__desc");
        const tagRow = card.querySelector(".tag-row");
        const actions = card.querySelectorAll(".video-feature__actions a");
        if (badge) badge.textContent = pick(item.badge, lang);
        if (titleLink) titleLink.textContent = pick(item.title, lang);
        if (desc) desc.innerHTML = pick(item.descHtml, lang);
        if (tagRow && item.tags) {
          const tags = item.tags[lang] || item.tags.en || [];
          tagRow.innerHTML = tags.map((tg) => `<span class="tag-pill">${escapeHtml(tg)}</span>`).join("");
        }
        if (actions[0]) actions[0].textContent = pick(item.primaryBtn, lang);
        if (actions[1]) actions[1].textContent = pick(item.ytBtn, lang);
      });
    }

    const updateShorts = (containerId, list) => {
      const wrap = document.getElementById(containerId);
      if (!wrap || !Array.isArray(list)) return;
      const cards = wrap.querySelectorAll(".short-card");
      list.forEach((item, idx) => {
        const card = cards[idx];
        if (!card) return;
        const badge = card.querySelector(".short-card__badge");
        const title = card.querySelector(".short-card__title");
        const sub = card.querySelector(".short-card__sub");
        if (badge && item.badge) badge.textContent = pick(item.badge, lang);
        if (title && item.title) title.textContent = pick(item.title, lang);
        if (sub && item.sub) sub.textContent = pick(item.sub, lang);
      });
    };

    updateShorts("vg-shorts-driving", cfg.shortsDriving);
    updateShorts("vg-shorts-idioms", cfg.shortsIdioms);
  }

  function renderChaptersInPlace(chapters, lang) {
    const wrap = document.getElementById("vg-chapters");
    if (!wrap || !Array.isArray(chapters)) return;
    const labels = wrap.querySelectorAll(".chapter-pill__label");
    chapters.forEach((ch, idx) => {
      if (labels[idx]) labels[idx].textContent = pick(ch, lang);
    });
  }

  function renderFaq(faqList, lang) {
    const wrap = document.getElementById("vg-faq-list");
    if (!wrap || !Array.isArray(faqList)) return;
    wrap.innerHTML = faqList
      .map(
        (item, idx) => `
        <details class="guide-faq-item"${idx < 2 ? " open" : ""}>
          <summary>${escapeHtml(pick(item.q, lang))}</summary>
          <p>${pick(item.aHtml, lang)}</p>
        </details>`
      )
      .join("");
  }

  function renderDriving(cfg, lang) {
    renderChaptersInPlace(cfg.chapters, lang);

    const blocksWrap = document.getElementById("vg-glossary-blocks");
    if (blocksWrap && Array.isArray(cfg.blocks)) {
      const cols = (cfg.tableCols && (cfg.tableCols[lang] || cfg.tableCols.en)) || [
        "Spanish Command",
        "English Meaning",
      ];
      const watchPrefix = pick(cfg.watchPrefix, lang);
      blocksWrap.innerHTML = cfg.blocks
        .map(
          (blk) => `
          <article class="guide-block" id="${escapeHtml(blk.id)}">
            <div class="guide-block__head">
              <h3 class="guide-block__title">${escapeHtml(pick(blk.title, lang))}</h3>
              <a class="meta-pill" href="https://www.youtube.com/watch?v=${encodeURIComponent(cfg.videoId)}&amp;t=${blk.sec}s" data-seek-video="${blk.sec}" data-seek-target="guide-video-player">${escapeHtml(watchPrefix)} ${escapeHtml(blk.time)}</a>
            </div>
            ${blk.leadHtml ? `<p class="guide-block__lead">${pick(blk.leadHtml, lang)}</p>` : ""}
            <div class="phrase-table-wrap">
              <table class="phrase-table">
                <thead>
                  <tr>${cols.map((c) => `<th>${escapeHtml(c)}</th>`).join("")}</tr>
                </thead>
                <tbody>
                  ${blk.rows
                    .map(
                      (r) =>
                        `<tr><td class="phrase-table__es">${escapeHtml(r.es)}</td><td>${escapeHtml(pick(r.meaning, lang))}</td></tr>`
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          </article>`
        )
        .join("");
    }

    const vdWrap = document.getElementById("vg-vd-grid");
    if (vdWrap && cfg.virtualDrive && Array.isArray(cfg.virtualDrive.cards)) {
      const showLabel = pick(cfg.virtualDrive.showLabel, lang);
      const hideLabel = pick(cfg.virtualDrive.hideLabel, lang);
      vdWrap.innerHTML = cfg.virtualDrive.cards
        .map(
          (card, idx) => `
          <div class="vd-card">
            <span class="meta-pill">${escapeHtml(pick(card.badge, lang))}</span>
            <p class="vd-card__phrase">${escapeHtml(card.phrase)}</p>
            <button class="btn btn--outline btn--sm" type="button" data-reveal-toggle="vd-ans-${idx + 1}" data-label-show="${escapeHtml(showLabel)}" data-label-hide="${escapeHtml(hideLabel)}" aria-expanded="false">${escapeHtml(showLabel)}</button>
            <p class="vd-card__answer" id="vd-ans-${idx + 1}" hidden>${escapeHtml(pick(card.answer, lang))}</p>
          </div>`
        )
        .join("");
    }

    renderFaq(cfg.faq, lang);
    initChapterJumps();
    initRevealToggles();
  }

  function renderThinkEp1(cfg, lang) {
    renderChaptersInPlace(cfg.chapters, lang);

    const blocksWrap = document.getElementById("vg-phrase-blocks");
    if (blocksWrap && Array.isArray(cfg.blocks)) {
      const watchPrefix = pick(cfg.watchPrefix, lang);
      blocksWrap.innerHTML = cfg.blocks
        .map((blk) => {
          const cols = (blk.cols && (blk.cols[lang] || blk.cols.en)) || [
            "Natural Spanish Option",
            "Nuance & Structure",
          ];
          return `
          <article class="guide-block">
            <div class="guide-block__head">
              <h3 class="guide-block__title">${escapeHtml(pick(blk.title, lang))}</h3>
              <a class="meta-pill" href="https://www.youtube.com/watch?v=${encodeURIComponent(cfg.videoId)}&amp;t=${blk.sec}s" data-seek-video="${blk.sec}" data-seek-target="guide-video-player">${escapeHtml(watchPrefix)} ${escapeHtml(blk.time)}</a>
            </div>
            ${blk.leadHtml ? `<p class="guide-block__lead">${pick(blk.leadHtml, lang)}</p>` : ""}
            <div class="phrase-table-wrap">
              <table class="phrase-table">
                <thead>
                  <tr>${cols.map((c) => `<th>${escapeHtml(c)}</th>`).join("")}</tr>
                </thead>
                <tbody>
                  ${blk.rows
                    .map(
                      (r) =>
                        `<tr><td class="phrase-table__es">${escapeHtml(r.es)}</td><td>${pick(r.noteHtml, lang)}</td></tr>`
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          </article>`;
        })
        .join("");
    }

    renderFaq(cfg.faq, lang);
    initChapterJumps();
  }

  function applyGuideLanguage(lang) {
    const main = document.querySelector("main[data-vg-page]");
    const i18n = window.IL_VIDEO_GUIDES_I18N;
    if (!main || !i18n) return;
    const pageKey = main.getAttribute("data-vg-page");
    const cfg = i18n[pageKey];
    if (!cfg) return;

    if (cfg.pageTitle) document.title = pick(cfg.pageTitle, lang);

    if (cfg.text) {
      document.querySelectorAll("[data-vg-text]").forEach((el) => {
        const key = el.getAttribute("data-vg-text");
        if (cfg.text[key]) el.textContent = pick(cfg.text[key], lang);
      });
    }

    if (cfg.html) {
      document.querySelectorAll("[data-vg-html]").forEach((el) => {
        const key = el.getAttribute("data-vg-html");
        if (cfg.html[key]) el.innerHTML = pick(cfg.html[key], lang);
      });
    }

    if (pageKey === "hub") renderHub(cfg, lang);
    else if (pageKey === "driving") renderDriving(cfg, lang);
    else if (pageKey === "think-ep1") renderThinkEp1(cfg, lang);
  }

  document.addEventListener("DOMContentLoaded", () => {
    initPlayers();
    initChapterJumps();
    initRevealToggles();

    if (window.IL_SHELL) {
      applyGuideLanguage(window.IL_SHELL.getLang());
      window.IL_SHELL.onLangChange((nextLang) => applyGuideLanguage(nextLang));
    }
  });
})();
