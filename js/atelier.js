/**
 * Inside Languages — Mediterranean Atelier Progressive Enhancements
 * - Living watercolor loop playback hygiene (IntersectionObserver, click toggle, reduced motion)
 * - Trilingual 3-step Pathfinder diagnostic routing directly into #book / #waitlist
 * - 2-tab Taste-the-System Studio (Real Context Reader + Mini Verb Trainer)
 * - Live Pack (Single / 5-Pack / 10-Pack) & Billing (Annual / Monthly) toggles on #programs
 * - Smart sticky quick-CTA that hides automatically on Cookie Banner, #waitlist, #book & Footer
 */
(() => {
  const I18N = window.INSIDE_LANGUAGES_I18N || {};

  function getActiveLang() {
    const raw = (
      document.documentElement.dataset.pageLang ||
      document.documentElement.lang ||
      localStorage.getItem("il_lang") ||
      "en"
    )
      .slice(0, 2)
      .toLowerCase();
    return I18N[raw]?.atelier ? raw : "en";
  }

  function getCopy() {
    const lang = getActiveLang();
    return I18N[lang]?.atelier || I18N.en?.atelier;
  }

  function trackEvent(name, params = {}) {
    if (typeof window.gtag === "function") {
      window.gtag("event", name, params);
    }
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ------------------------------------------------------------------
     1. Living Watercolor Loop Hygiene
  ------------------------------------------------------------------ */
  function initLivingLoops() {
    const loops = Array.from(document.querySelectorAll("video.living-loop"));
    if (!loops.length) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      loops.forEach((v) => {
        v.removeAttribute("autoplay");
        v.dataset.animState = "paused";
        v.pause();
      });
      return;
    }

    const prepMuted = (v) => {
      v.muted = true;
      v.defaultMuted = true;
      v.playsInline = true;
      v.setAttribute("playsinline", "");
      v.setAttribute("webkit-playsinline", "true");
      v.setAttribute("muted", "");
    };

    const markReady = (v) => {
      if (v.readyState >= 2) v.classList.add("is-ready");
    };

    let needsUnlock = false;
    const attachUnlockListeners = () => {
      if (needsUnlock) return;
      needsUnlock = true;
      const retryBlocked = () => {
        let anySucceeded = false;
        let stillBlocked = false;
        loops.forEach((v) => {
          if (v.dataset.animState === "playing" && v.paused && v.dataset.userPaused !== "1") {
            prepMuted(v);
            const p = v.play();
            if (p && typeof p.then === "function") {
              p.then(() => {
                anySucceeded = true;
                markReady(v);
              }).catch(() => {
                stillBlocked = true;
              });
            }
          }
        });
        if (anySucceeded && !stillBlocked) {
          removeUnlockListeners();
        }
      };
      const removeUnlockListeners = () => {
        if (!needsUnlock) return;
        needsUnlock = false;
        document.removeEventListener("touchstart", retryBlocked);
        document.removeEventListener("pointerdown", retryBlocked);
        document.removeEventListener("scroll", retryBlocked);
      };
      document.addEventListener("touchstart", retryBlocked, { passive: true });
      document.addEventListener("pointerdown", retryBlocked, { passive: true });
      document.addEventListener("scroll", retryBlocked, { passive: true });
    };

    const setLoopState = (v, shouldPlay) => {
      const arch = v.closest(".med-arch");
      if (shouldPlay) {
        const wasPlaying = v.dataset.animState === "playing";
        v.dataset.animState = "playing";
        arch?.classList.add("is-animating");
        if (!wasPlaying || v.paused) {
          prepMuted(v);
          const p = v.play();
          if (p && typeof p.then === "function") {
            p.then(() => markReady(v)).catch(() => attachUnlockListeners());
          }
        }
      } else {
        v.dataset.animState = "paused";
        arch?.classList.remove("is-animating");
        if (!v.paused) v.pause();
      }
    };

    const evaluateLoop = (v) => {
      if (document.visibilityState === "hidden") {
        setLoopState(v, false);
        return;
      }

      const headerBottom = document.getElementById("site-header")?.getBoundingClientRect().bottom || 0;
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const rect = v.getBoundingClientRect();
      const visibleTop = Math.max(rect.top, headerBottom);
      const visibleBottom = Math.min(rect.bottom, vh);
      const visiblePx = Math.max(0, visibleBottom - visibleTop);
      const visibleRatio = rect.height > 0 ? visiblePx / rect.height : 0;
      const currentlyActive = v.dataset.animState === "playing";

      if (!v.classList.contains("hero-atelier__video") && v.dataset.userPaused === "1") {
        setLoopState(v, false);
        return;
      }

      // Fluent rule: start as soon as user scrolls onto picture; keep playing while any part is visible; pause only when completely out of sight.
      const shouldPlay = currentlyActive
        ? visiblePx > 4
        : visibleRatio >= 0.15 || visiblePx >= 80;
      setLoopState(v, shouldPlay);
    };

    let rafId = 0;
    const syncAllLoops = () => {
      rafId = 0;
      loops.forEach(evaluateLoop);
    };
    const scheduleSync = () => {
      if (!rafId) rafId = window.requestAnimationFrame(syncAllLoops);
    };

    let primed = false;
    const primeOffscreenLoops = () => {
      if (primed) return;
      primed = true;
      loops.forEach((v) => {
        if (v.classList.contains("hero-atelier__video")) return;
        v.preload = "auto";
        if (v.readyState === 0) {
          try {
            v.load();
          } catch (e) {}
        }
      });
    };

    loops.forEach((v) => {
      prepMuted(v);
      v.dataset.animState = "paused";
      if (!v.classList.contains("hero-atelier__video")) {
        v.removeAttribute("autoplay");
      }
      if (v.readyState >= 2) markReady(v);
      ["loadeddata", "canplay", "playing"].forEach((evt) => {
        v.addEventListener(evt, () => {
          markReady(v);
          if (evt === "canplay") evaluateLoop(v);
          if (v.classList.contains("hero-atelier__video")) primeOffscreenLoops();
        });
      });
    });

    window.addEventListener("load", () => setTimeout(primeOffscreenLoops, 150), { once: true });
    setTimeout(primeOffscreenLoops, 400);

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(scheduleSync, {
        rootMargin: "0px",
        threshold: [0, 0.05, 0.15, 0.35, 0.65, 1],
      });
      loops.forEach((v) => obs.observe(v));
    }

    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync, { passive: true });

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") {
        loops.forEach((v) => setLoopState(v, false));
      } else {
        scheduleSync();
      }
    });

    loops.forEach((v) => {
      if (v.classList.contains("hero-atelier__video")) return;
      v.addEventListener("click", () => {
        if (v.dataset.userPaused === "1" || v.paused) {
          v.dataset.userPaused = "0";
          evaluateLoop(v);
          if (v.dataset.animState !== "playing") setLoopState(v, true);
        } else {
          v.dataset.userPaused = "1";
          setLoopState(v, false);
        }
      });
    });

    syncAllLoops();
  }

  /* ------------------------------------------------------------------
     1c. Active Navigation Scroll Spy (Desktop Underline + Mobile Pill Sync)
  ------------------------------------------------------------------ */
  function initNavScrollSpy() {
    const navWrap = document.querySelector(".site-header .nav-bar > nav");
    const links = Array.from(document.querySelectorAll('.site-header .nav-links a[href^="#"]'));
    if (!links.length) return;

    const pairs = links
      .map((link) => {
        const id = link.getAttribute("href").slice(1);
        const target = document.getElementById(id);
        return target ? { link, target } : null;
      })
      .filter(Boolean);

    if (!pairs.length) return;

    let activeId = null;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      if (window.scrollY < 260) {
        if (activeId !== null) {
          activeId = null;
          pairs.forEach(({ link }) => link.classList.remove("is-active"));
          if (navWrap && window.innerWidth <= 1019) {
            navWrap.scrollTo({ left: 0, behavior: "smooth" });
          }
        }
        return;
      }

      const headerH = document.getElementById("site-header")?.getBoundingClientRect().height || 80;
      const probeY = headerH + 90;
      let next = null;

      pairs.forEach(({ target }) => {
        const rect = target.getBoundingClientRect();
        if (rect.top <= probeY) {
          if (!next || rect.top > next.top) {
            next = { id: target.id, top: rect.top };
          }
        }
      });

      const nextId = next ? next.id : null;
      if (nextId === activeId) return;
      activeId = nextId;

      pairs.forEach(({ link, target }) => {
        const isCurrent = target.id === activeId;
        link.classList.toggle("is-active", isCurrent);
        if (isCurrent && navWrap && window.innerWidth <= 1019) {
          const left =
            link.offsetLeft - navWrap.clientWidth / 2 + link.offsetWidth / 2;
          navWrap.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
        }
      });
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    update();
  }

  /* ------------------------------------------------------------------
     1b. Brand Logo Scroll-to-Top Hygiene
  ------------------------------------------------------------------ */
  function initBrandLogoScroll() {
    const brandLinks = document.querySelectorAll('.site-header .brand[href="#top"]');
    if (!brandLinks.length) return;

    brandLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
        if (window.location.hash && window.history?.replaceState) {
          window.history.replaceState(null, "", window.location.pathname + window.location.search);
        }
      });
    });
  }

  /* ------------------------------------------------------------------
     2. Trilingual 3-Step Pathfinder Diagnostic
  ------------------------------------------------------------------ */
  function initPathfinder() {
    const host = document.getElementById("atelier-quiz-host");
    if (!host) return;
    const copy = getCopy()?.pathfinder;
    if (!copy) return;

    let step = 0;
    const answers = {};

    const routeRecommendation = (rec) => {
      const lang = getActiveLang();
      if (rec.target === "waitlist") {
        const box = document.getElementById("waitlist-interest-premium");
        if (box) box.checked = true;
        const msg = document.getElementById("waitlist-message");
        if (msg && !msg.value.trim()) msg.value = rec.prefillNote || "";
        const target = document.getElementById("waitlist") || document.getElementById("book");
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
          setTimeout(() => document.getElementById("waitlist-name")?.focus(), 450);
        }
      } else {
        const progSelect = document.getElementById("booking-program");
        if (progSelect && rec.program) progSelect.value = rec.program;
        const lvlSelect = document.getElementById("booking-level");
        if (lvlSelect && answers[0]) {
          lvlSelect.value = answers[0] === "b1b2" ? "B1" : "A1-A2";
        }
        const goalInput = document.getElementById("booking-goal");
        if (goalInput && !goalInput.value.trim()) goalInput.value = rec.prefillNote || "";
        const bookEl = document.getElementById("book");
        if (bookEl) {
          bookEl.scrollIntoView({ behavior: "smooth", block: "start" });
          setTimeout(() => document.getElementById("booking-name")?.focus(), 450);
        }
      }
      trackEvent("pathfinder_cta_click", { recommendation: rec.key, language: lang });
    };

    const pickRecommendation = () => {
      const level = answers[0];
      const goal = answers[1];
      const style = answers[2];
      if (style === "group" || (style !== "1on1" && goal === "speak" && level === "b1b2")) {
        return copy.recs.club;
      }
      if (style === "self" || (style !== "1on1" && goal === "calm")) {
        return copy.recs.premium;
      }
      return copy.recs.coaching;
    };

    const render = () => {
      const steps = copy.steps;
      if (step < steps.length) {
        const s = steps[step];
        const bars = steps
          .map((_, i) => `<span class="atelier-quiz-bar ${i <= step ? "is-on" : ""}"></span>`)
          .join("");
        const opts = s.opts
          .map(
            (o) => `
          <button class="atelier-quiz-opt" type="button" data-val="${escapeHtml(o.val)}">
            <span><strong>${escapeHtml(o.t)}</strong><span>${escapeHtml(o.s)}</span></span>
            <span class="atelier-arr" aria-hidden="true">→</span>
          </button>`
          )
          .join("");
        const stepLabel = copy.stepLabel
          .replace("{n}", String(step + 1))
          .replace("{total}", String(steps.length));

        host.innerHTML = `
          <div class="atelier-quiz-progress">
            <div class="atelier-quiz-bars">${bars}</div>
            <span class="atelier-quiz-step">${escapeHtml(stepLabel)}</span>
          </div>
          <h3 class="atelier-quiz-q">${escapeHtml(s.title)}</h3>
          <div class="atelier-quiz-opts">${opts}</div>
          <div class="atelier-quiz-nav">
            ${
              step > 0
                ? `<button class="atelier-text-btn" type="button" id="atelier-q-back">${escapeHtml(copy.backLabel)}</button>`
                : `<span>${escapeHtml(copy.takesNote)}</span>`
            }
            <span>${escapeHtml(copy.noEmailNote)}</span>
          </div>`;

        host.querySelectorAll(".atelier-quiz-opt").forEach((btn) => {
          btn.addEventListener("click", () => {
            answers[step] = btn.dataset.val;
            step += 1;
            render();
            if (step === steps.length) {
              const rec = pickRecommendation();
              trackEvent("pathfinder_complete", {
                recommendation: rec.key,
                level: answers[0],
                goal: answers[1],
                style: answers[2],
                language: getActiveLang(),
              });
            }
          });
        });

        const backBtn = document.getElementById("atelier-q-back");
        if (backBtn) {
          backBtn.addEventListener("click", () => {
            step = Math.max(0, step - 1);
            render();
          });
        }
      } else {
        const rec = pickRecommendation();
        host.innerHTML = `
          <div class="atelier-quiz-result">
            <div class="atelier-res-kicker">${escapeHtml(rec.kicker)}</div>
            <h3 class="atelier-res-title">${escapeHtml(rec.title)}</h3>
            <div class="atelier-res-price">${escapeHtml(rec.price)}</div>
            <p class="atelier-res-why">${escapeHtml(rec.why)}</p>
            <div class="atelier-res-rhythm"><strong>${escapeHtml(copy.rhythmLabel)}</strong> ${escapeHtml(rec.rhythm)}</div>
            <div class="atelier-res-actions">
              <button class="btn btn--coral btn--sm" type="button" id="atelier-res-cta">${escapeHtml(rec.cta)}</button>
              <button class="btn btn--outline btn--sm" type="button" id="atelier-res-retake">${escapeHtml(copy.retakeLabel)}</button>
            </div>
          </div>`;

        document.getElementById("atelier-res-cta")?.addEventListener("click", () => routeRecommendation(rec));
        document.getElementById("atelier-res-retake")?.addEventListener("click", () => {
          step = 0;
          render();
        });
      }
    };

    render();
  }

  /* ------------------------------------------------------------------
     3. 2-Tab Taste-the-System Studio (Context Reader + Mini Verb Trainer)
  ------------------------------------------------------------------ */
  function initStudio() {
    const studioCopy = getCopy()?.studio;
    const readerPane = document.getElementById("atelier-pane-reader");
    const verbPane = document.getElementById("atelier-pane-verbs");
    if (!studioCopy || !readerPane || !verbPane) return;

    const tabs = document.querySelectorAll("[data-atelier-studio]");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const mode = tab.dataset.atelierStudio;
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-on", active);
          t.setAttribute("aria-selected", String(active));
        });
        const showReader = mode === "reader";
        readerPane.hidden = !showReader;
        verbPane.hidden = showReader;
        trackEvent("studio_tab_switch", { tab: mode, language: getActiveLang() });
      });
    });

    const prompts = studioCopy.prompts || [];
    if (!prompts.length) return;

    let idx = 0;
    let score = 0;
    let answered = false;

    const countEl = document.getElementById("atelier-vt-count");
    const scoreEl = document.getElementById("atelier-vt-score");
    const promptEl = document.getElementById("atelier-vt-prompt");
    const subEl = document.getElementById("atelier-vt-sub");
    const choicesEl = document.getElementById("atelier-vt-choices");
    const feedbackEl = document.getElementById("atelier-vt-feedback");
    const nextBtn = document.getElementById("atelier-vt-next");

    const renderPrompt = () => {
      const item = prompts[idx];
      answered = false;
      if (countEl) {
        countEl.textContent = studioCopy.countLabel
          .replace("{n}", String(idx + 1))
          .replace("{total}", String(prompts.length));
      }
      if (scoreEl) {
        scoreEl.textContent = studioCopy.scoreLabel
          .replace("{s}", String(score))
          .replace("{total}", String(prompts.length));
      }
      if (promptEl) promptEl.textContent = item.prompt;
      if (subEl) subEl.textContent = item.sub;
      if (feedbackEl) feedbackEl.textContent = studioCopy.initialHint;
      if (nextBtn) {
        nextBtn.hidden = true;
        nextBtn.textContent = idx < prompts.length - 1 ? studioCopy.nextLabel : studioCopy.restartLabel;
      }
      if (choicesEl) {
        choicesEl.innerHTML = item.opts
          .map((o) => `<button class="atelier-vt-btn" type="button" data-opt="${escapeHtml(o)}">${escapeHtml(o)}</button>`)
          .join("");
        choicesEl.querySelectorAll(".atelier-vt-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (answered) return;
            answered = true;
            const ok = btn.dataset.opt === item.ans;
            if (ok) {
              score += 1;
              btn.classList.add("is-ok");
            } else {
              btn.classList.add("is-no");
              choicesEl.querySelector(`[data-opt="${CSS.escape(item.ans)}"]`)?.classList.add("is-ok");
            }
            if (scoreEl) {
              scoreEl.textContent = studioCopy.scoreLabel
                .replace("{s}", String(score))
                .replace("{total}", String(prompts.length));
            }
            if (feedbackEl) {
              const prefix = ok
                ? studioCopy.correctPrefix
                : studioCopy.wrongPrefix.replace("{ans}", item.ans);
              feedbackEl.textContent = `${prefix} ${item.why}`;
            }
            if (nextBtn) nextBtn.hidden = false;
            trackEvent("mini_verb_answer", { prompt: item.prompt, correct: ok, language: getActiveLang() });
          });
        });
      }
    };

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (idx < prompts.length - 1) idx += 1;
        else {
          idx = 0;
          score = 0;
        }
        renderPrompt();
      });
    }

    renderPrompt();
  }

  /* ------------------------------------------------------------------
     4. Program Pack & Billing Toggles (Default 5-Pack & Annual)
  ------------------------------------------------------------------ */
  function initProgramToggles() {
    const t = getCopy()?.toggles;
    if (!t) return;

    let selectedCoachingNote = t.coaching.pack5.note;
    let selectedPremiumNote = t.premium.annual.note;

    const coachBtns = document.querySelectorAll("[data-atelier-coach]");
    const coachAmount = document.getElementById("atelier-coach-amount");
    const coachUnit = document.getElementById("atelier-coach-unit");
    const coachSaving = document.getElementById("atelier-coach-saving");

    const applyCoaching = (key) => {
      const m = t.coaching[key];
      if (!m) return;
      selectedCoachingNote = m.note;
      coachBtns.forEach((b) => {
        const active = b.dataset.atelierCoach === key;
        b.classList.toggle("is-on", active);
        b.setAttribute("aria-pressed", String(active));
      });
      if (coachAmount) coachAmount.textContent = m.amount;
      if (coachUnit) coachUnit.textContent = m.unit;
      if (coachSaving) coachSaving.textContent = m.saving;
    };

    coachBtns.forEach((b) => {
      b.addEventListener("click", () => applyCoaching(b.dataset.atelierCoach));
    });

    const premBtns = document.querySelectorAll("[data-atelier-prem]");
    const premAmount = document.getElementById("atelier-prem-amount");
    const premUnit = document.getElementById("atelier-prem-unit");
    const premSaving = document.getElementById("atelier-prem-saving");

    const applyPremium = (key) => {
      const m = t.premium[key];
      if (!m) return;
      selectedPremiumNote = m.note;
      premBtns.forEach((b) => {
        const active = b.dataset.atelierPrem === key;
        b.classList.toggle("is-on", active);
        b.setAttribute("aria-pressed", String(active));
      });
      if (premAmount) premAmount.textContent = m.amount;
      if (premUnit) premUnit.textContent = m.unit;
      if (premSaving) premSaving.textContent = m.saving;
    };

    premBtns.forEach((b) => {
      b.addEventListener("click", () => applyPremium(b.dataset.atelierPrem));
    });

    // Apply defaults after app.js renders static base prices
    applyCoaching("pack5");
    applyPremium("annual");

    // Carry the toggled pack/billing choice into the booking goal note when CTA is clicked
    document.querySelectorAll('[data-select-program="1-on-1"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        const goal = document.getElementById("booking-goal");
        if (goal && !goal.value.trim()) goal.value = selectedCoachingNote;
      });
    });
    document.querySelectorAll('[data-select-program="course"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        const goal = document.getElementById("booking-goal");
        if (goal && !goal.value.trim()) goal.value = selectedPremiumNote;
      });
    });
  }

  /* ------------------------------------------------------------------
     5. Smart Sticky Quick-CTA (Never overlaps Cookie Banner, #book or Footer)
  ------------------------------------------------------------------ */
  function initStickyCta() {
    const bar = document.getElementById("atelier-sticky-cta");
    if (!bar) return;

    const cookieBanner = document.getElementById("cookie-banner");
    const suppressTargets = [
      document.getElementById("pathfinder"),
      document.getElementById("book"),
      document.querySelector(".site-footer"),
    ].filter(Boolean);
    const intersectingSet = new Set();

    const syncVisibility = () => {
      const cookieOpen = Boolean(cookieBanner && !cookieBanner.hidden);
      const pastHero = window.scrollY > 680;
      const inSuppressedZone = intersectingSet.size > 0;
      bar.classList.toggle("is-visible", pastHero);
      bar.classList.toggle("is-suppressed", cookieOpen || inSuppressedZone);
    };

    window.addEventListener("scroll", syncVisibility, { passive: true });

    if (cookieBanner && "MutationObserver" in window) {
      const mo = new MutationObserver(syncVisibility);
      mo.observe(cookieBanner, { attributes: true, attributeFilter: ["hidden"] });
    }

    if ("IntersectionObserver" in window && suppressTargets.length) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) intersectingSet.add(entry.target);
            else intersectingSet.delete(entry.target);
          });
          syncVisibility();
        },
        { threshold: 0.05 }
      );
      suppressTargets.forEach((el) => io.observe(el));
    }

    syncVisibility();
  }

  // Start living loops immediately; run interactive hydration right after app.js
  document.addEventListener("DOMContentLoaded", () => {
    initLivingLoops();
    setTimeout(() => {
      initBrandLogoScroll();
      initNavScrollSpy();
      initPathfinder();
      initStudio();
      initProgramToggles();
      initStickyCta();
    }, 0);
  });
})();
