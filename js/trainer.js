/**
 * Inside Languages — Spanish Verb Trainer Interactive Engine (v20261230b)
 * Modes: Verb Forms & Verbs in Context · Levels A1–B2 · Choice & Type-Answer modes
 */
(() => {
  const UI = window.IL_TRAINER_UI;
  const VERBS = window.IL_TRAINER_VERBS;
  const ROUND_SIZE = 8;

  const state = {
    lang: "en",
    mode: "forms", // "forms" | "context"
    level: "all", // "all" | "A1" | "A2" | "B1" | "B2"
    tense: "all", // "all" | "presente" | "reflexivos" | "indefinido" | "imperfecto" | "futuro" | "subjuntivo"
    inputStyle: "choice", // "choice" | "type"
    deck: [],
    idx: 0,
    answered: false,
    lastCorrect: false,
    hintShown: false,
    correctCount: 0,
    attemptedCount: 0,
    streak: 0,
    missedIds: [],
    inSummary: false,
  };

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function stripAccents(str) {
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function normalize(str) {
    return String(str || "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ");
  }

  function getFilteredPool() {
    return VERBS.filter((v) => {
      if (state.level !== "all" && v.level !== state.level) return false;
      if (state.tense !== "all" && v.tense !== state.tense) return false;
      return true;
    });
  }

  function startRound(customPool = null) {
    const pool = customPool && customPool.length ? customPool : getFilteredPool();
    const fallback = pool.length ? pool : VERBS;
    state.deck = shuffle(fallback).slice(0, Math.min(ROUND_SIZE, fallback.length));
    state.idx = 0;
    state.answered = false;
    state.hintShown = false;
    state.inSummary = false;
    state.missedIds = [];
    if (!customPool) {
      state.correctCount = 0;
      state.attemptedCount = 0;
      state.streak = 0;
    }
    renderAll();
    window.IL_SHELL?.trackEvent("trainer_start", {
      mode: state.mode,
      level: state.level,
      tense: state.tense,
      input_style: state.inputStyle,
      language: state.lang,
    });
  }

  function t() {
    return UI[state.lang] || UI.en;
  }

  function renderStaticText() {
    const dict = t();
    if (dict.pageTitle) document.title = dict.pageTitle;
    document.querySelectorAll("[data-t-i18n]").forEach((el) => {
      const key = el.getAttribute("data-t-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-tense-btn]").forEach((btn) => {
      const key = btn.getAttribute("data-tense-btn");
      if (key === "all") {
        btn.textContent = dict.tenseAll;
      } else if (dict.tenses[key]) {
        btn.textContent = dict.tenses[key];
      }
    });
  }

  function renderFilterStates() {
    document.querySelectorAll("[data-mode-btn]").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-mode-btn") === state.mode));
    });
    document.querySelectorAll("[data-level-btn]").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-level-btn") === state.level));
    });
    document.querySelectorAll("[data-tense-btn]").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-tense-btn") === state.tense));
    });
    document.querySelectorAll("[data-input-btn]").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-input-btn") === state.inputStyle));
    });
  }

  function renderStats() {
    const correctEl = document.getElementById("stat-correct");
    const streakEl = document.getElementById("stat-streak");
    const accEl = document.getElementById("stat-accuracy");
    if (correctEl) correctEl.textContent = String(state.correctCount);
    if (streakEl) streakEl.textContent = String(state.streak);
    const acc = state.attemptedCount ? Math.round((state.correctCount / state.attemptedCount) * 100) : 100;
    if (accEl) accEl.textContent = `${acc}%`;
  }

  function renderSavedVocab() {
    const listEl = document.getElementById("trainer-vocab-list");
    const emptyEl = document.getElementById("trainer-vocab-empty");
    if (!listEl || !window.IL_SHELL) return;
    const dict = t();
    const vocab = window.IL_SHELL.loadVocab();
    if (emptyEl) emptyEl.hidden = vocab.length > 0;
    listEl.innerHTML = vocab
      .map(
        (item) => `
      <li class="vocab-mini-item">
        <div>
          <strong>${item.es}</strong>
          <span>${item.meaning[state.lang] || item.meaning.en || ""}</span>
        </div>
        <button class="icon-remove-btn" type="button" data-remove-vocab="${item.id}" aria-label="${dict.removeWord || "Remove"}">×</button>
      </li>`
      )
      .join("");

    listEl.querySelectorAll("[data-remove-vocab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-remove-vocab");
        const next = window.IL_SHELL.loadVocab().filter((x) => x.id !== id);
        window.IL_SHELL.saveVocab(next);
        renderSavedVocab();
        renderExercise();
      });
    });
  }

  function renderSummary() {
    const dict = t();
    const card = document.getElementById("trainer-card");
    if (!card) return;
    const total = state.deck.length || 1;
    const roundCorrect = total - state.missedIds.length;
    const pct = Math.round((roundCorrect / total) * 100);
    const msg = state.missedIds.length === 0 ? dict.summaryGreat : dict.summaryKeepGoing;

    card.innerHTML = `
      <div class="summary-box">
        <div class="summary-score">${roundCorrect} / ${total} (${pct}%)</div>
        <p class="section-lead" style="max-width: 48ch; margin-inline: auto;">${msg}</p>
        <div class="summary-actions">
          ${
            state.missedIds.length > 0
              ? `<button class="btn btn--coral" type="button" id="btn-retry-missed">${dict.retryMissed} (${state.missedIds.length})</button>`
              : ""
          }
          <button class="btn btn--primary" type="button" id="btn-new-round">${dict.newRound}</button>
        </div>
      </div>
    `;

    const retryBtn = document.getElementById("btn-retry-missed");
    if (retryBtn) {
      retryBtn.addEventListener("click", () => {
        const missedVerbs = VERBS.filter((v) => state.missedIds.includes(v.id));
        startRound(missedVerbs);
      });
    }
    const newBtn = document.getElementById("btn-new-round");
    if (newBtn) newBtn.addEventListener("click", () => startRound());

    window.IL_SHELL?.trackEvent("trainer_complete", {
      score: roundCorrect,
      total,
      mode: state.mode,
      level: state.level,
      language: state.lang,
    });
  }

  function renderExercise() {
    if (state.inSummary) {
      renderSummary();
      return;
    }

    const dict = t();
    const item = state.deck[state.idx];
    const card = document.getElementById("trainer-card");
    if (!item || !card) return;

    const total = state.deck.length;
    const progressPct = Math.round(((state.idx + (state.answered ? 1 : 0)) / total) * 100);
    const tenseName = dict.tenses[item.tense] || item.tense;
    const isSaved = window.IL_SHELL ? window.IL_SHELL.hasVocabItem(item.id) : false;

    const blankText = state.answered ? item.answer : "______";
    const blankClass = state.answered
      ? state.lastCorrect
        ? "exercise-blank is-correct"
        : "exercise-blank is-wrong"
      : "exercise-blank";

    const questionHtml =
      state.mode === "context"
        ? `${item.contextBefore}<span class="${blankClass}">${blankText}</span>${item.contextAfter}`
        : `${dict.promptFormPrefix} <strong>${item.infinitive}</strong> → <em>${item.subject}</em> <span class="${blankClass}">${blankText}</span>`;

    // Deterministic shuffled order per item in round
    if (!item._shuffledOptions) {
      item._shuffledOptions = shuffle(item.options);
    }

    const answerAreaHtml =
      state.inputStyle === "choice"
        ? `<div class="options-grid" role="group" aria-label="Verb choices">
            ${item._shuffledOptions
              .map((opt, idx) => {
                let cls = "option-btn";
                if (state.answered) {
                  if (normalize(opt) === normalize(item.answer)) cls += " is-correct";
                  else if (state.chosen === opt) cls += " is-wrong";
                }
                return `<button class="${cls}" type="button" data-option="${opt}" ${state.answered ? "disabled" : ""}>
                  <span class="option-btn__key">${idx + 1}</span>
                  <span>${opt}</span>
                </button>`;
              })
              .join("")}
          </div>`
        : `<div class="type-answer-box">
            <div class="type-answer-row">
              <input
                class="type-answer-input"
                id="type-answer-input"
                type="text"
                autocomplete="off"
                spellcheck="false"
                placeholder="${dict.typePlaceholder}"
                value="${state.answered ? state.chosen || "" : ""}"
                ${state.answered ? "disabled" : ""}
              />
              <button class="btn btn--primary" type="button" id="btn-check-typed" ${state.answered ? "disabled" : ""}>${dict.checkBtn}</button>
            </div>
            <div class="accent-bar" aria-label="Spanish accent letters">
              ${["á", "é", "í", "ó", "ú", "ñ"]
                .map((ch) => `<button class="accent-key" type="button" data-accent="${ch}" ${state.answered ? "disabled" : ""}>${ch}</button>`)
                .join("")}
            </div>
          </div>`;

    const feedbackHtml = state.answered
      ? `<div class="feedback-panel ${state.lastCorrect ? "" : "is-wrong"}" role="status" aria-live="polite">
          <div class="feedback-panel__title">
            ${state.lastCorrect ? dict.correctTitle : `${dict.wrongTitle} <strong>${item.answer}</strong>`}
          </div>
          ${state.accentReminder ? `<p style="margin:0 0 0.45rem; font-weight:700;">${dict.accentNotice} <strong>${item.answer}</strong></p>` : ""}
          <p class="feedback-panel__explain">${item.explanation[state.lang] || item.explanation.en}</p>
          <div class="feedback-panel__example">
            <span style="font-size:0.78rem; text-transform:uppercase; letter-spacing:0.06em; font-weight:800; opacity:0.8;">${dict.exampleLabel}</span>
            <em>“${item.contextBefore}${item.answer}${item.contextAfter}”</em>
            <span>${item.translation[state.lang] || item.translation.en}</span>
          </div>
        </div>`
      : "";

    card.innerHTML = `
      <div class="trainer-progress">
        <span>${state.idx + 1} ${dict.of} ${total}</span>
        <span>${item.level} · ${tenseName}</span>
      </div>
      <div class="progress-track" aria-hidden="true">
        <div class="progress-fill" style="width: ${progressPct}%"></div>
      </div>

      <div class="exercise-badges">
        <span class="level-badge">${item.level}</span>
        <span class="meta-chip">${tenseName}</span>
        <span class="meta-chip">${item.infinitive} (${item.subject})</span>
      </div>

      <div class="exercise-prompt-box">
        <p class="exercise-question">${questionHtml}</p>
        ${
          state.hintShown && !state.answered
            ? `<div class="exercise-hint">${item.hint[state.lang] || item.hint.en}</div>`
            : ""
        }
      </div>

      ${answerAreaHtml}
      ${feedbackHtml}

      <div class="trainer-actions">
        <div class="trainer-actions__left">
          ${
            !state.answered && !state.hintShown
              ? `<button class="btn btn--outline btn--sm" type="button" id="btn-show-hint">${dict.hintBtn}</button>`
              : ""
          }
          <button class="save-star-btn" type="button" id="btn-save-vocab" aria-pressed="${String(isSaved)}">
            ${isSaved ? dict.savedBtn : `★ ${dict.saveBtn}`}
          </button>
        </div>
        ${
          state.answered
            ? `<button class="btn btn--coral" type="button" id="btn-next-verb">${
                state.idx + 1 < total ? dict.nextBtn : dict.finishBtn
              }</button>`
            : ""
        }
      </div>
    `;

    // Wire events
    card.querySelectorAll("[data-option]").forEach((btn) => {
      btn.addEventListener("click", () => submitAnswer(btn.getAttribute("data-option")));
    });

    const inputEl = document.getElementById("type-answer-input");
    const checkBtn = document.getElementById("btn-check-typed");
    if (checkBtn && inputEl) {
      checkBtn.addEventListener("click", () => {
        if (inputEl.value.trim()) submitAnswer(inputEl.value);
      });
      inputEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && inputEl.value.trim()) {
          e.preventDefault();
          submitAnswer(inputEl.value);
        }
      });
      if (!state.answered) inputEl.focus();
    }

    card.querySelectorAll("[data-accent]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!inputEl) return;
        const ch = btn.getAttribute("data-accent");
        const start = inputEl.selectionStart ?? inputEl.value.length;
        const end = inputEl.selectionEnd ?? inputEl.value.length;
        inputEl.value = inputEl.value.slice(0, start) + ch + inputEl.value.slice(end);
        inputEl.focus();
        inputEl.setSelectionRange(start + ch.length, start + ch.length);
      });
    });

    const hintBtn = document.getElementById("btn-show-hint");
    if (hintBtn) {
      hintBtn.addEventListener("click", () => {
        state.hintShown = true;
        renderExercise();
      });
    }

    const saveBtn = document.getElementById("btn-save-vocab");
    if (saveBtn && window.IL_SHELL) {
      saveBtn.addEventListener("click", () => {
        window.IL_SHELL.toggleVocabItem({
          id: item.id,
          es: `${item.infinitive} → ${item.answer}`,
          meaning: item.translation,
        });
        renderSavedVocab();
        renderExercise();
      });
    }

    const nextBtn = document.getElementById("btn-next-verb");
    if (nextBtn) {
      nextBtn.addEventListener("click", advance);
    }
  }

  function submitAnswer(rawValue) {
    if (state.answered) return;
    const item = state.deck[state.idx];
    if (!item) return;

    const given = normalize(rawValue);
    const expected = normalize(item.answer);
    const exactMatch = given === expected;
    const accentFreeMatch = !exactMatch && stripAccents(given) === stripAccents(expected);

    state.answered = true;
    state.chosen = rawValue.trim();
    state.lastCorrect = exactMatch || accentFreeMatch;
    state.accentReminder = accentFreeMatch;
    state.attemptedCount += 1;

    if (state.lastCorrect) {
      state.correctCount += 1;
      state.streak += 1;
    } else {
      state.streak = 0;
      if (!state.missedIds.includes(item.id)) state.missedIds.push(item.id);
    }

    window.IL_SHELL?.trackEvent("trainer_answer", {
      verb_id: item.id,
      level: item.level,
      tense: item.tense,
      mode: state.mode,
      correct: state.lastCorrect,
    });

    renderStats();
    renderExercise();
  }

  function advance() {
    if (state.idx + 1 < state.deck.length) {
      state.idx += 1;
      state.answered = false;
      state.hintShown = false;
      state.chosen = "";
      state.accentReminder = false;
      renderExercise();
    } else {
      state.inSummary = true;
      renderSummary();
    }
  }

  function renderAll() {
    renderStaticText();
    renderFilterStates();
    renderStats();
    renderSavedVocab();
    renderExercise();
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (window.IL_SHELL) {
      state.lang = window.IL_SHELL.getLang();
      window.IL_SHELL.onLangChange((nextLang) => {
        state.lang = nextLang;
        renderAll();
      });
    }

    document.querySelectorAll("[data-mode-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mode = btn.getAttribute("data-mode-btn");
        state.deck.forEach((v) => delete v._shuffledOptions);
        startRound();
      });
    });

    document.querySelectorAll("[data-level-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.level = btn.getAttribute("data-level-btn");
        startRound();
      });
    });

    document.querySelectorAll("[data-tense-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tense = btn.getAttribute("data-tense-btn");
        startRound();
      });
    });

    document.querySelectorAll("[data-input-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.inputStyle = btn.getAttribute("data-input-btn");
        renderFilterStates();
        renderExercise();
      });
    });

    // Keyboard shortcuts: 1-4 for options, Enter to advance once answered
    document.addEventListener("keydown", (e) => {
      if (state.inSummary) return;
      if (state.answered && e.key === "Enter") {
        e.preventDefault();
        advance();
        return;
      }
      if (!state.answered && state.inputStyle === "choice" && ["1", "2", "3", "4"].includes(e.key)) {
        const btns = document.querySelectorAll("[data-option]");
        const target = btns[Number(e.key) - 1];
        if (target) target.click();
      }
    });

    startRound();
  });
})();
