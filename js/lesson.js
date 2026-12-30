/**
 * Inside Languages — 8-Step Interactive Video Lesson Engine (v20261230c)
 * Renders all 8 steps directly in the browser with saved progress, online notebook,
 * 6 interactive Practica sub-tabs, speaking timer, live expression detector, and Mi vocabulario.
 */
(() => {
  const DATA = window.IL_LESSON_DATA;
  const PROGRESS_KEY = `il_lesson_progress_${DATA.lessonId}`;
  const NOTES_KEY = `il_lesson_notes_${DATA.lessonId}`;

  const state = {
    lang: "en",
    activeSubtab: "vocab",
    completedSteps: new Set(),
    notes: { warmup: "", writing: "" },
    timerSeconds: 60,
    timerId: null,
    listenBlindMode: false,
  };

  let activeListenAudio = null;
  let activeListenReset = null;

  function stopActiveListenAudio() {
    if (activeListenAudio) {
      try {
        activeListenAudio.pause();
      } catch (_) {}
      activeListenAudio = null;
    }
    if (activeListenReset) {
      activeListenReset();
      activeListenReset = null;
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

  function formatAudioTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const s = Math.floor(sec);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  }

  function loadLocalState() {
    try {
      const done = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "[]");
      if (Array.isArray(done)) state.completedSteps = new Set(done);
      const savedNotes = JSON.parse(localStorage.getItem(NOTES_KEY) || "{}");
      if (savedNotes && typeof savedNotes === "object") {
        state.notes.warmup = savedNotes.warmup || "";
        state.notes.writing = savedNotes.writing || "";
      }
    } catch (_) {}
  }

  function saveProgress() {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify([...state.completedSteps]));
  }

  function saveNotes() {
    localStorage.setItem(NOTES_KEY, JSON.stringify(state.notes));
  }

  function ui() {
    return DATA.ui[state.lang] || DATA.ui.en;
  }

  function stripAccents(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function initVideoPlayer() {
    const player = document.getElementById("lesson-video-player");
    if (!player || player.dataset.bound) return;
    player.dataset.bound = "1";

    const loadIframe = () => {
      window.IL_SHELL?.trackEvent("youtube_lesson_play", {
        video_id: DATA.videoId,
        lesson_id: DATA.lessonId,
      });
      player.innerHTML = `<iframe
        src="https://www.youtube-nocookie.com/embed/${DATA.videoId}?autoplay=1&rel=0"
        title="Inside Languages — Productividad y descanso (B1–B2)"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen></iframe>`;
    };

    player.addEventListener("click", loadIframe, { once: true });
    player.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        loadIframe();
      }
    });
  }

  function renderTextNodes() {
    const t = ui();
    if (t.pageTitle) document.title = t.pageTitle;
    document.querySelectorAll("[data-l-i18n]").forEach((el) => {
      const key = el.getAttribute("data-l-i18n");
      if (typeof t[key] === "string") el.textContent = t[key];
    });

    const outcomesEl = document.getElementById("lesson-outcomes");
    if (outcomesEl) {
      outcomesEl.innerHTML = t.outcomes.map((o) => `<li>${o}</li>`).join("");
    }
  }

  function renderVistaRapida() {
    const t = ui();
    const container = document.getElementById("vista-grid");
    if (!container) return;
    container.innerHTML = DATA.expressions
      .map((expr) => {
        const saved = window.IL_SHELL ? window.IL_SHELL.hasVocabItem(expr.id) : false;
        return `
        <div class="vista-item">
          <div class="vista-item__left">
            <span class="vista-item__num">${expr.num}</span>
            <span class="vista-item__phrase">${expr.es}</span>
          </div>
          <button class="save-star-btn" type="button" data-save-expr="${expr.id}" aria-pressed="${String(saved)}">
            ${saved ? "★" : "☆"}
          </button>
        </div>`;
      })
      .join("");

    bindSaveExprButtons(container);
  }

  function bindSaveExprButtons(scope) {
    scope.querySelectorAll("[data-save-expr]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-save-expr");
        const expr = DATA.expressions.find((e) => e.id === id);
        if (!expr || !window.IL_SHELL) return;
        window.IL_SHELL.toggleVocabItem({
          id: expr.id,
          es: expr.es,
          meaning: expr.meaning,
        });
        renderVistaRapida();
        renderStep3Expressions();
        renderStep6Workbook();
        renderStep8Vocab();
      });
    });
  }

  function renderSidebar() {
    const t = ui();
    const list = document.getElementById("lesson-index-list");
    const pctEl = document.getElementById("lesson-progress-text");
    const barEl = document.getElementById("lesson-progress-fill");
    const doneCount = state.completedSteps.size;
    if (pctEl) pctEl.textContent = `${doneCount} / 8 ${t.progressLabel}`;
    if (barEl) barEl.style.width = `${Math.round((doneCount / 8) * 100)}%`;

    if (!list) return;
    list.innerHTML = t.stepTitles
      .map((s) => {
        const done = state.completedSteps.has(s.num);
        return `<li>
          <a href="#step-${s.num}" class="${done ? "is-done" : ""}" data-index-step="${s.num}">
            <span class="lesson-index__num">${done ? "✓" : s.num}</span>
            <span>${s.title}</span>
          </a>
        </li>`;
      })
      .join("");

    list.querySelectorAll("[data-index-step]").forEach((link) => {
      link.addEventListener("click", () => {
        const num = link.getAttribute("data-index-step");
        const details = document.getElementById(`step-${num}`);
        if (details) details.open = true;
      });
    });
  }

  function renderStepHeaders() {
    const t = ui();
    t.stepTitles.forEach((s) => {
      const card = document.getElementById(`step-${s.num}`);
      if (!card) return;
      const done = state.completedSteps.has(s.num);
      card.classList.toggle("is-completed", done);
      const badge = card.querySelector(".step-num-badge");
      if (badge) badge.textContent = done ? "✓" : String(s.num);
      const titleEl = card.querySelector(".step-card__title");
      const subEl = card.querySelector(".step-card__sub");
      const durEl = card.querySelector(".step-duration");
      if (titleEl) titleEl.textContent = s.title;
      if (subEl) subEl.textContent = s.sub;
      if (durEl) durEl.textContent = s.dur;

      const doneBtn = card.querySelector(`[data-toggle-done="${s.num}"]`);
      if (doneBtn) {
        doneBtn.setAttribute("aria-pressed", String(done));
        doneBtn.textContent = done ? t.markedDone : t.markDone;
      }
    });
  }

  function renderStep1Warmup() {
    const container = document.getElementById("step-1-content");
    if (!container) return;
    const t = ui();
    const qs = DATA.warmupQuestions[state.lang] || DATA.warmupQuestions.en;
    container.innerHTML = `
      <p style="margin:0 0 0.85rem; color:var(--ink-muted); font-size:0.95rem;">${t.step1Intro}</p>
      <ul class="outcomes-list" style="margin-bottom:1rem;">
        ${qs.map((q) => `<li>${q}</li>`).join("")}
      </ul>
      <textarea class="note-textarea" id="warmup-notes" placeholder="${t.step1Placeholder}">${state.notes.warmup}</textarea>
    `;
    const ta = document.getElementById("warmup-notes");
    if (ta) {
      ta.addEventListener("input", () => {
        state.notes.warmup = ta.value;
        saveNotes();
        renderStep6Workbook();
      });
    }
  }

  function renderStep2Video() {
    const container = document.getElementById("step-2-content");
    if (!container) return;
    const t = ui();
    container.innerHTML = `
      <p style="margin:0 0 0.9rem; color:var(--ink-muted); font-size:0.95rem;">${t.step2Intro}</p>
      <div style="display:flex; flex-direction:column; gap:0.65rem; margin-bottom:1rem;">
        ${t.step2Checks
          .map(
            (item, i) => `
          <label style="display:flex; align-items:flex-start; gap:0.6rem; background:var(--bg-cream); padding:0.75rem 0.95rem; border-radius:12px; cursor:pointer; font-size:0.93rem;">
            <input type="checkbox" style="margin-top:4px; accent-color:var(--teal);" data-watch-chk="${i}" />
            <span>${item}</span>
          </label>`
          )
          .join("")}
      </div>
      <a class="btn btn--outline btn--sm" href="#lesson-video-player">${t.step2JumpBtn}</a>
    `;
  }

  function renderStep3Expressions() {
    const container = document.getElementById("step-3-content");
    if (!container) return;
    const t = ui();
    container.innerHTML = `
      <div class="expr-cards-grid">
        ${DATA.expressions
          .map((expr) => {
            const saved = window.IL_SHELL ? window.IL_SHELL.hasVocabItem(expr.id) : false;
            return `
            <article class="expr-card">
              <div>
                <div class="expr-card__top">
                  <span class="expr-card__es">${expr.num} · «${expr.es}»</span>
                  <button class="save-star-btn" type="button" data-save-expr="${expr.id}" aria-pressed="${String(saved)}">
                    ${saved ? t.savedWord : `★ ${t.saveWord}`}
                  </button>
                </div>
                <p class="expr-card__meaning">${expr.meaning[state.lang] || expr.meaning.en}</p>
              </div>
              <p class="expr-card__example">“${expr.example}”</p>
            </article>`;
          })
          .join("")}
      </div>
    `;
    bindSaveExprButtons(container);
  }

  function renderQuizList(containerId, items, kind) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = `<div class="quiz-list">
      ${items
        .map((item, idx) => {
          const qText = typeof item.q === "string" ? item.q : item.q[state.lang] || item.q.en;
          const opts = Array.isArray(item.options) ? item.options : item.options[state.lang] || item.options.en;
          return `
          <div class="quiz-item" data-quiz-idx="${idx}">
            <p class="quiz-item__q">${idx + 1}. ${qText}</p>
            <div class="quiz-choices">
              ${opts
                .map(
                  (opt, oIdx) => `
                <button class="quiz-choice" type="button" data-q-kind="${kind}" data-q-idx="${idx}" data-o-idx="${oIdx}" data-o-val="${opt}">
                  ${opt}
                </button>`
                )
                .join("")}
            </div>
            <div class="quiz-note" id="${kind}-note-${idx}" hidden></div>
          </div>`;
        })
        .join("")}
    </div>`;

    container.querySelectorAll(".quiz-choice").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-q-idx"));
        const oIdx = Number(btn.getAttribute("data-o-idx"));
        const oVal = btn.getAttribute("data-o-val");
        const item = items[idx];
        const parent = btn.closest(".quiz-item");
        const isCorrect =
          typeof item.answerIdx === "number" ? oIdx === item.answerIdx : oVal === item.answer;

        parent.querySelectorAll(".quiz-choice").forEach((b, bIdx) => {
          b.classList.remove("is-correct", "is-wrong");
          const bCorrect =
            typeof item.answerIdx === "number"
              ? bIdx === item.answerIdx
              : b.getAttribute("data-o-val") === item.answer;
          if (b === btn) {
            b.classList.add(isCorrect ? "is-correct" : "is-wrong");
          } else if (!isCorrect && bCorrect) {
            b.classList.add("is-correct");
          }
        });

        const noteEl = document.getElementById(`${kind}-note-${idx}`);
        if (noteEl && item.note) {
          noteEl.textContent = item.note[state.lang] || item.note.en;
          noteEl.hidden = false;
        }
      });
    });
  }

  function renderListeningQuiz(containerId, items) {
    const container = document.getElementById(containerId);
    if (!container) return;
    stopActiveListenAudio();

    const t = ui();
    const playIcon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v13.72a1 1 0 0 0 1.53.85l10.6-6.86a1 1 0 0 0 0-1.7L9.53 4.29A1 1 0 0 0 8 5.14Z"/></svg>`;
    const pauseIcon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/></svg>`;

    container.innerHTML = `
      <div class="listen-toolbar">
        <p class="listen-toolbar__intro">${escapeHtml(t.listenIntro || "")}</p>
        <label class="listen-blind-toggle">
          <input type="checkbox" id="listen-blind-toggle" ${state.listenBlindMode ? "checked" : ""} />
          <span>${escapeHtml(t.listenHideText || "Audio-only mode")}</span>
        </label>
      </div>
      <div class="quiz-list">
        ${items
          .map((item, idx) => {
            const qText = typeof item.q === "string" ? item.q : item.q[state.lang] || item.q.en;
            const opts = Array.isArray(item.options) ? item.options : item.options[state.lang] || item.options.en;
            const speaker = item.speaker ? item.speaker[state.lang] || item.speaker.en : "";
            return `
            <div class="quiz-item quiz-item--listen" data-quiz-idx="${idx}">
              <div class="listen-head">
                <span class="listen-num">${idx + 1}.</span>
                ${speaker ? `<span class="listen-speaker">${escapeHtml(speaker)}</span>` : ""}
              </div>
              <div class="listen-player" data-listen-player="${idx}">
                <audio preload="metadata" src="${escapeHtml(item.audio || "")}"></audio>
                <button class="listen-play-btn" type="button" aria-label="${escapeHtml(t.listenPlay || "Play")}" title="${escapeHtml(t.listenPlay || "Play")}">
                  ${playIcon}
                </button>
                <input class="listen-seek" type="range" min="0" max="100" value="0" step="0.5" aria-label="${escapeHtml(t.listenPlay || "Audio progress")}" />
                <span class="listen-time">0:00</span>
                <button class="listen-speed-btn" type="button" aria-pressed="false" title="${escapeHtml(t.listenSpeedTitle || "Playback speed")}">${escapeHtml(t.listenSpeedNormal || "1×")}</button>
              </div>
              <p class="quiz-item__q listen-prompt" ${state.listenBlindMode ? "hidden" : ""}>${escapeHtml(qText)}</p>
              <div class="quiz-choices">
                ${opts
                  .map(
                    (opt, oIdx) => `
                  <button class="quiz-choice" type="button" data-q-kind="listen" data-q-idx="${idx}" data-o-idx="${oIdx}" data-o-val="${escapeHtml(opt)}">
                    ${escapeHtml(opt)}
                  </button>`
                  )
                  .join("")}
              </div>
              <div class="quiz-note listen-note" id="listen-note-${idx}" hidden></div>
            </div>`;
          })
          .join("")}
      </div>
    `;

    const blindToggle = container.querySelector("#listen-blind-toggle");
    if (blindToggle) {
      blindToggle.addEventListener("change", () => {
        state.listenBlindMode = blindToggle.checked;
        container.querySelectorAll(".quiz-item--listen").forEach((card) => {
          const promptEl = card.querySelector(".listen-prompt");
          if (!promptEl) return;
          const answered = card.dataset.answered === "1";
          promptEl.hidden = state.listenBlindMode && !answered;
        });
      });
    }

    container.querySelectorAll(".listen-player").forEach((wrap) => {
      const audio = wrap.querySelector("audio");
      const playBtn = wrap.querySelector(".listen-play-btn");
      const seek = wrap.querySelector(".listen-seek");
      const timeEl = wrap.querySelector(".listen-time");
      const speedBtn = wrap.querySelector(".listen-speed-btn");
      if (!audio || !playBtn || !seek || !timeEl || !speedBtn) return;

      let slow = false;
      const syncTime = () => {
        const cur = audio.currentTime || 0;
        const dur = Number.isFinite(audio.duration) ? audio.duration : 0;
        if (dur > 0) {
          seek.value = String((cur / dur) * 100);
          timeEl.textContent = `${formatAudioTime(cur)} / ${formatAudioTime(dur)}`;
        } else {
          timeEl.textContent = formatAudioTime(cur);
        }
      };

      const resetBtnUI = () => {
        playBtn.classList.remove("is-playing");
        playBtn.innerHTML = playIcon;
        playBtn.setAttribute("aria-label", t.listenPlay || "Play");
        playBtn.setAttribute("title", t.listenPlay || "Play");
      };

      audio.addEventListener("loadedmetadata", syncTime);
      audio.addEventListener("timeupdate", syncTime);
      audio.addEventListener("ended", () => {
        audio.currentTime = 0;
        syncTime();
        resetBtnUI();
        if (activeListenAudio === audio) {
          activeListenAudio = null;
          activeListenReset = null;
        }
      });

      playBtn.addEventListener("click", () => {
        if (!audio.paused) {
          audio.pause();
          resetBtnUI();
          if (activeListenAudio === audio) {
            activeListenAudio = null;
            activeListenReset = null;
          }
          return;
        }
        stopActiveListenAudio();
        audio.playbackRate = slow ? 0.8 : 1.0;
        const p = audio.play();
        playBtn.classList.add("is-playing");
        playBtn.innerHTML = pauseIcon;
        playBtn.setAttribute("aria-label", t.listenPause || "Pause");
        playBtn.setAttribute("title", t.listenPause || "Pause");
        activeListenAudio = audio;
        activeListenReset = resetBtnUI;
        if (p && typeof p.catch === "function") {
          p.catch(() => {
            resetBtnUI();
            activeListenAudio = null;
            activeListenReset = null;
          });
        }
      });

      seek.addEventListener("input", () => {
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          audio.currentTime = (Number(seek.value) / 100) * audio.duration;
          syncTime();
        }
      });

      speedBtn.addEventListener("click", () => {
        slow = !slow;
        audio.playbackRate = slow ? 0.8 : 1.0;
        speedBtn.classList.toggle("is-slow", slow);
        speedBtn.setAttribute("aria-pressed", String(slow));
        speedBtn.textContent = slow ? t.listenSpeedSlow || "0.8×" : t.listenSpeedNormal || "1×";
      });
    });

    container.querySelectorAll(".quiz-choice").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-q-idx"));
        const oVal = btn.getAttribute("data-o-val");
        const item = items[idx];
        const parent = btn.closest(".quiz-item");
        if (!parent || !item) return;
        const isCorrect = oVal === item.answer;
        parent.dataset.answered = "1";

        const promptEl = parent.querySelector(".listen-prompt");
        if (promptEl) promptEl.hidden = false;

        parent.querySelectorAll(".quiz-choice").forEach((b) => {
          b.classList.remove("is-correct", "is-wrong");
          const bCorrect = b.getAttribute("data-o-val") === item.answer;
          if (b === btn) {
            b.classList.add(isCorrect ? "is-correct" : "is-wrong");
          } else if (!isCorrect && bCorrect) {
            b.classList.add("is-correct");
          }
        });

        const noteEl = document.getElementById(`listen-note-${idx}`);
        if (noteEl) {
          const safeTranscript = escapeHtml(item.transcript || "");
          const safeAns = escapeHtml(item.answer || "");
          const highlighted = safeAns
            ? safeTranscript.replace(safeAns, `<strong>${safeAns}</strong>`)
            : safeTranscript;
          const noteText = item.note ? escapeHtml(item.note[state.lang] || item.note.en || "") : "";
          noteEl.innerHTML = `
            <div class="listen-transcript">
              <span class="listen-transcript__label">${escapeHtml(t.listenTranscriptLabel || "Full sentence:")}</span>
              «${highlighted}»
            </div>
            ${noteText ? `<div class="listen-transcript__note">${noteText}</div>` : ""}
          `;
          noteEl.hidden = false;
        }
      });
    });
  }

  function renderStep4Practica() {
    const t = ui();
    stopActiveListenAudio();
    // Subtab labels
    document.querySelectorAll("[data-subtab-btn]").forEach((btn) => {
      const id = btn.getAttribute("data-subtab-btn");
      if (t.subtabs[id]) btn.textContent = t.subtabs[id];
      btn.setAttribute("aria-selected", String(id === state.activeSubtab));
    });
    document.querySelectorAll("[data-subtab-panel]").forEach((panel) => {
      panel.hidden = panel.getAttribute("data-subtab-panel") !== state.activeSubtab;
    });

    renderQuizList("subtab-vocab-body", DATA.vocabQuiz, "vocab");
    renderQuizList("subtab-comp-body", DATA.compQuiz, "comp");
    renderListeningQuiz("subtab-listen-body", DATA.listenQuiz);
    renderQuizList("subtab-grammar-body", DATA.grammarQuiz, "grammar");

    // 4.5 Habla (Speaking Prompts + 60s Timer)
    const speakEl = document.getElementById("subtab-speak-body");
    if (speakEl) {
      const prompts = DATA.speakingPrompts[state.lang] || DATA.speakingPrompts.en;
      speakEl.innerHTML = `
        <p style="margin:0 0 0.85rem; color:var(--ink-muted); font-size:0.94rem;">${t.speakPromptIntro}</p>
        <div class="timer-bar">
          <span class="timer-display" id="speak-timer-display">01:00</span>
          <button class="btn btn--primary btn--sm" type="button" id="speak-timer-start">${t.speakTimerStart}</button>
          <button class="btn btn--outline btn--sm" type="button" id="speak-timer-reset">${t.speakTimerReset}</button>
        </div>
        <ul class="outcomes-list">
          ${prompts.map((p) => `<li>${p}</li>`).join("")}
        </ul>
      `;

      const display = document.getElementById("speak-timer-display");
      const startBtn = document.getElementById("speak-timer-start");
      const resetBtn = document.getElementById("speak-timer-reset");

      const fmt = (sec) => `0${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
      if (display) display.textContent = fmt(state.timerSeconds);

      if (startBtn) {
        startBtn.addEventListener("click", () => {
          if (state.timerId) {
            clearInterval(state.timerId);
            state.timerId = null;
            startBtn.textContent = t.speakTimerStart;
            return;
          }
          if (state.timerSeconds <= 0) state.timerSeconds = 60;
          startBtn.textContent = t.speakTimerPause;
          state.timerId = setInterval(() => {
            state.timerSeconds -= 1;
            if (display) display.textContent = fmt(Math.max(0, state.timerSeconds));
            if (state.timerSeconds <= 0) {
              clearInterval(state.timerId);
              state.timerId = null;
              startBtn.textContent = t.speakTimerStart;
            }
          }, 1000);
        });
      }
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          if (state.timerId) {
            clearInterval(state.timerId);
            state.timerId = null;
          }
          state.timerSeconds = 60;
          if (display) display.textContent = fmt(60);
          if (startBtn) startBtn.textContent = t.speakTimerStart;
        });
      }
    }

    // 4.6 Escribe (Live Expression Detector)
    const writeEl = document.getElementById("subtab-write-body");
    if (writeEl) {
      writeEl.innerHTML = `
        <p style="margin:0 0 0.65rem; color:var(--ink-muted); font-size:0.94rem;">${t.writeIntro}</p>
        <div class="target-pills-row" id="write-target-pills"></div>
        <textarea class="note-textarea" id="lesson-writing-area" placeholder="${t.writePlaceholder}">${state.notes.writing}</textarea>
        <p style="margin:0.5rem 0 0; font-size:0.84rem; font-weight:700; color:var(--teal);" id="write-used-counter"></p>
      `;

      const ta = document.getElementById("lesson-writing-area");
      const updateWritingBadges = () => {
        const clean = stripAccents(ta ? ta.value : "");
        const pillsEl = document.getElementById("write-target-pills");
        const counterEl = document.getElementById("write-used-counter");
        let used = 0;
        if (pillsEl) {
          pillsEl.innerHTML = DATA.expressions
            .map((e) => {
              const hit = e.detect.some((kw) => clean.includes(stripAccents(kw)));
              if (hit) used += 1;
              return `<span class="target-pill ${hit ? "is-used" : ""}">${hit ? "✓ " : ""}${e.es}</span>`;
            })
            .join("");
        }
        if (counterEl) counterEl.textContent = `${used} / ${DATA.expressions.length} ${t.writeUsedCount}`;
      };

      if (ta) {
        ta.addEventListener("input", () => {
          state.notes.writing = ta.value;
          saveNotes();
          updateWritingBadges();
          renderStep6Workbook();
        });
      }
      updateWritingBadges();
    }
  }

  function renderStep5Scenarios() {
    const container = document.getElementById("step-5-content");
    if (!container) return;
    const t = ui();
    container.innerHTML = `<div class="quiz-list">
      ${DATA.scenarios
        .map(
          (sc, idx) => `
        <article class="quiz-item">
          <p class="quiz-item__q">${sc.title[state.lang] || sc.title.en}</p>
          <p style="margin:0 0 0.75rem; font-size:0.92rem; color:var(--ink-muted);">${sc.prompt[state.lang] || sc.prompt.en}</p>
          <button class="btn btn--outline btn--sm" type="button" data-model-btn="${idx}">${t.showModel}</button>
          <p class="expr-card__example" id="scenario-model-${idx}" hidden style="margin-top:0.75rem;">${sc.model}</p>
        </article>`
        )
        .join("")}
    </div>`;

    container.querySelectorAll("[data-model-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = btn.getAttribute("data-model-btn");
        const model = document.getElementById(`scenario-model-${idx}`);
        if (!model) return;
        model.hidden = !model.hidden;
        btn.textContent = model.hidden ? t.showModel : t.hideModel;
      });
    });
  }

  function renderStep6Workbook() {
    const container = document.getElementById("step-6-content");
    if (!container) return;
    const t = ui();
    const vocab = window.IL_SHELL ? window.IL_SHELL.loadVocab() : [];
    const step1Title = (t.stepTitles[0] && t.stepTitles[0].title) || "Antes de ver";
    const step8Title = (t.stepTitles[7] && t.stepTitles[7].title) || "Mi vocabulario";
    container.innerHTML = `
      <p style="margin:0 0 1rem; color:var(--ink-muted); font-size:0.94rem;">${t.workbookIntro}</p>
      <div class="quiz-list" style="margin-bottom:1.1rem;">
        <div class="quiz-item">
          <p class="quiz-item__q">1 · ${escapeHtml(step1Title)}</p>
          <p style="margin:0; font-size:0.9rem; color:var(--ink-muted); white-space:pre-wrap;">${escapeHtml(state.notes.warmup || "—")}</p>
        </div>
        <div class="quiz-item">
          <p class="quiz-item__q">${escapeHtml(t.subtabs.write)}</p>
          <p style="margin:0; font-size:0.9rem; color:var(--ink-muted); white-space:pre-wrap;">${escapeHtml(state.notes.writing || "—")}</p>
        </div>
        <div class="quiz-item">
          <p class="quiz-item__q">8 · ${escapeHtml(step8Title)} (${vocab.length})</p>
          <p style="margin:0; font-size:0.9rem; color:var(--ink-muted);">${
            vocab.length ? vocab.map((v) => escapeHtml(v.es)).join(" · ") : "—"
          }</p>
        </div>
      </div>
      <button class="btn btn--primary btn--sm" type="button" id="btn-print-workbook">${t.printBtn}</button>
    `;

    const printBtn = document.getElementById("btn-print-workbook");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }
  }

  function renderStep7Recall() {
    const introEl = document.getElementById("step-7-intro");
    if (introEl) introEl.textContent = ui().recallIntro;
    renderQuizList("step-7-quiz", DATA.recallQuiz, "recall");
  }

  function renderStep8Vocab() {
    const container = document.getElementById("step-8-content");
    if (!container || !window.IL_SHELL) return;
    const t = ui();
    const vocab = window.IL_SHELL.loadVocab();
    if (vocab.length === 0) {
      container.innerHTML = `<p style="margin:0; color:var(--ink-muted); font-size:0.94rem;">${t.vocabEmpty}</p>`;
      return;
    }

    container.innerHTML = `
      <ul class="vocab-mini-list" style="max-height:none; margin-bottom:1rem;">
        ${vocab
          .map(
            (v) => `
          <li class="vocab-mini-item">
            <div>
              <strong>${v.es}</strong>
              <span>${v.meaning[state.lang] || v.meaning.en || ""}</span>
            </div>
            <button class="icon-remove-btn" type="button" data-remove-v="${v.id}" aria-label="${escapeHtml(t.removeWord || "Remove")}">×</button>
          </li>`
          )
          .join("")}
      </ul>
      <button class="btn btn--outline btn--sm" type="button" id="btn-copy-vocab">${t.copyVocabBtn}</button>
    `;

    container.querySelectorAll("[data-remove-v]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-remove-v");
        window.IL_SHELL.saveVocab(window.IL_SHELL.loadVocab().filter((x) => x.id !== id));
        renderVistaRapida();
        renderStep3Expressions();
        renderStep6Workbook();
        renderStep8Vocab();
      });
    });

    const copyBtn = document.getElementById("btn-copy-vocab");
    if (copyBtn && navigator.clipboard) {
      copyBtn.addEventListener("click", async () => {
        const text = vocab.map((v) => `${v.es} — ${v.meaning[state.lang] || v.meaning.en || ""}`).join("\n");
        try {
          await navigator.clipboard.writeText(text);
          copyBtn.textContent = t.copiedNotice;
          setTimeout(() => {
            copyBtn.textContent = t.copyVocabBtn;
          }, 1800);
        } catch (_) {}
      });
    }
  }

  function renderLessonReference() {
    const ref = DATA.reference;
    if (!ref) return;
    const lang = state.lang;
    const pick = (obj) => (obj ? obj[lang] || obj.en || "" : "");

    const eyebrowEl = document.getElementById("ref-eyebrow");
    const titleEl = document.getElementById("ref-title");
    const leadEl = document.getElementById("ref-lead");
    const chaptersEl = document.getElementById("ref-chapters");
    const glossaryTitleEl = document.getElementById("ref-glossary-title");
    const glossaryTableEl = document.getElementById("ref-glossary-table");
    const faqEl = document.getElementById("ref-faq");

    if (eyebrowEl) eyebrowEl.textContent = pick(ref.eyebrow);
    if (titleEl) titleEl.textContent = pick(ref.title);
    if (leadEl) leadEl.textContent = pick(ref.lead);
    if (glossaryTitleEl) glossaryTitleEl.textContent = pick(ref.glossaryTitle);

    if (chaptersEl && Array.isArray(ref.chapters)) {
      chaptersEl.innerHTML = ref.chapters
        .map(
          (ch) =>
            `<a class="chapter-pill" href="https://www.youtube.com/watch?v=${encodeURIComponent(DATA.videoId)}&amp;t=${ch.sec}s" target="_blank" rel="noopener noreferrer"><span class="chapter-pill__time">${escapeHtml(ch.time)}</span><span class="chapter-pill__label">${escapeHtml(pick(ch.label))}</span></a>`
        )
        .join("");
    }

    if (glossaryTableEl) {
      const cols = (ref.glossaryCols && (ref.glossaryCols[lang] || ref.glossaryCols.en)) || [
        "Spanish Expression",
        "English Meaning",
        "Natural Example",
      ];
      glossaryTableEl.innerHTML = `
        <thead>
          <tr>${cols.map((c) => `<th>${escapeHtml(c)}</th>`).join("")}</tr>
        </thead>
        <tbody>
          ${DATA.expressions
            .map(
              (expr) =>
                `<tr><td class="phrase-table__es">${escapeHtml(expr.es)}</td><td>${escapeHtml(pick(expr.meaning))}</td><td>${escapeHtml(expr.example)}</td></tr>`
            )
            .join("")}
        </tbody>
      `;
    }

    if (faqEl && Array.isArray(ref.faq)) {
      faqEl.innerHTML = ref.faq
        .map(
          (item, idx) => `
          <details class="guide-faq-item"${idx === 0 ? " open" : ""}>
            <summary>${escapeHtml(pick(item.q))}</summary>
            <p>${pick(item.aHtml)}</p>
          </details>`
        )
        .join("");
    }
  }

  function renderAll() {
    renderTextNodes();
    renderVistaRapida();
    renderSidebar();
    renderStepHeaders();
    renderStep1Warmup();
    renderStep2Video();
    renderStep3Expressions();
    renderStep4Practica();
    renderStep5Scenarios();
    renderStep6Workbook();
    renderStep7Recall();
    renderStep8Vocab();
    renderLessonReference();
  }

  document.addEventListener("DOMContentLoaded", () => {
    loadLocalState();
    initVideoPlayer();

    if (window.IL_SHELL) {
      state.lang = window.IL_SHELL.getLang();
      window.IL_SHELL.onLangChange((nextLang) => {
        state.lang = nextLang;
        renderAll();
      });
    }

    document.querySelectorAll("[data-subtab-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeSubtab = btn.getAttribute("data-subtab-btn");
        renderStep4Practica();
      });
    });

    document.querySelectorAll("[data-toggle-done]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const stepNum = Number(btn.getAttribute("data-toggle-done"));
        if (state.completedSteps.has(stepNum)) {
          state.completedSteps.delete(stepNum);
        } else {
          state.completedSteps.add(stepNum);
          window.IL_SHELL?.trackEvent("lesson_step_complete", {
            lesson_id: DATA.lessonId,
            step: stepNum,
            language: state.lang,
          });
        }
        saveProgress();
        renderSidebar();
        renderStepHeaders();
      });
    });

    renderAll();
  });
})();
