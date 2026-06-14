(function () {
  "use strict";

  // ============ STATE ============
  const STORAGE_KEY = "periodontia-quiz-state-v1";

  const state = {
    current: 0, // 0-indexed into QUESTIONS
    answers: {}, // questionId -> { selected: number, correct: boolean }
    hintsShown: {}, // questionId -> true
  };

  // ============ DOM REFS ============
  const el = {
    moduleNav: document.getElementById("moduleNav"),
    moduleLabel: document.getElementById("moduleLabel"),
    questionCounter: document.getElementById("questionCounter"),
    questionId: document.getElementById("questionId"),
    questionTag: document.getElementById("questionTag"),
    questionStem: document.getElementById("questionStem"),
    optionsList: document.getElementById("optionsList"),
    hintBtn: document.getElementById("hintBtn"),
    hintBox: document.getElementById("hintBox"),
    hintText: document.getElementById("hintText"),
    confirmBtn: document.getElementById("confirmBtn"),
    feedbackBox: document.getElementById("feedbackBox"),
    feedbackIcon: document.getElementById("feedbackIcon"),
    feedbackStatus: document.getElementById("feedbackStatus"),
    feedbackComment: document.getElementById("feedbackComment"),
    prevBtn: document.getElementById("prevBtn"),
    nextBtn: document.getElementById("nextBtn"),
    scoreValue: document.getElementById("scoreValue"),
    scoreRingFg: document.getElementById("scoreRingFg"),
    progressLabel: document.getElementById("progressLabel"),
    reviewBtn: document.getElementById("reviewBtn"),
    resetBtn: document.getElementById("resetBtn"),
    sidebar: document.querySelector(".sidebar"),
    sidebarToggle: document.getElementById("sidebarToggle"),
    resultOverlay: document.getElementById("resultOverlay"),
    finalScore: document.getElementById("finalScore"),
    moduleBreakdown: document.getElementById("moduleBreakdown"),
    modalReviewBtn: document.getElementById("modalReviewBtn"),
    modalCloseBtn: document.getElementById("modalCloseBtn"),
  };

  const RING_CIRCUMFERENCE = 2 * Math.PI * 44; // r=44

  // ============ PERSISTENCE ============
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        current: state.current,
        answers: state.answers,
        hintsShown: state.hintsShown,
      }));
    } catch (e) {
      /* localStorage may be unavailable; fail silently */
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        state.current = parsed.current || 0;
        state.answers = parsed.answers || {};
        state.hintsShown = parsed.hintsShown || {};
      }
    } catch (e) {
      /* ignore corrupted state */
    }
  }

  // ============ HELPERS ============
  function getQuestion(index) {
    return QUESTIONS[index];
  }

  function getModule(moduleId) {
    return MODULES.find((m) => m.id === moduleId);
  }

  function moduleStats(moduleId) {
    const mod = getModule(moduleId);
    const ids = [];
    for (let i = mod.range[0]; i <= mod.range[1]; i++) ids.push(i);
    let answered = 0;
    let correct = 0;
    ids.forEach((id) => {
      const a = state.answers[id];
      if (a) {
        answered++;
        if (a.correct) correct++;
      }
    });
    return { total: ids.length, answered, correct };
  }

  function overallStats() {
    let answered = 0;
    let correct = 0;
    QUESTIONS.forEach((q) => {
      const a = state.answers[q.id];
      if (a) {
        answered++;
        if (a.correct) correct++;
      }
    });
    return { total: QUESTIONS.length, answered, correct };
  }

  function findFirstUnanswered() {
    for (let i = 0; i < QUESTIONS.length; i++) {
      if (!state.answers[QUESTIONS[i].id]) return i;
    }
    return -1;
  }

  function findFirstWrong() {
    for (let i = 0; i < QUESTIONS.length; i++) {
      const a = state.answers[QUESTIONS[i].id];
      if (a && !a.correct) return i;
    }
    return -1;
  }

  // ============ RENDER: SIDEBAR ============
  function renderSidebarModules() {
    el.moduleNav.innerHTML = "";
    MODULES.forEach((mod) => {
      const stats = moduleStats(mod.id);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "module-link";
      btn.setAttribute("data-module-id", String(mod.id));
      btn.innerHTML = `
        <span class="module-link__stage">${mod.id}</span>
        <span class="module-link__body">
          <span class="module-link__name">${escapeHtml(mod.name)}</span>
          <span class="module-link__progress">${stats.answered}/${stats.total} respondidas</span>
        </span>
      `;
      btn.addEventListener("click", () => {
        goToQuestion(mod.range[0] - 1);
        closeSidebarOnMobile();
      });
      el.moduleNav.appendChild(btn);
    });
    updateActiveModule();
  }

  function updateActiveModule() {
    const q = getQuestion(state.current);
    const links = el.moduleNav.querySelectorAll(".module-link");
    links.forEach((link) => {
      const id = Number(link.getAttribute("data-module-id"));
      link.classList.toggle("is-active", id === q.module);
      const progress = link.querySelector(".module-link__progress");
      const stats = moduleStats(id);
      progress.textContent = `${stats.answered}/${stats.total} respondidas`;
    });
  }

  function renderScore() {
    const stats = overallStats();
    el.scoreValue.textContent = String(stats.correct);
    el.progressLabel.textContent = `${stats.answered} respondidas`;
    const ratio = stats.answered > 0 ? stats.correct / stats.total : 0;
    const offset = RING_CIRCUMFERENCE * (1 - (stats.correct / stats.total));
    el.scoreRingFg.style.strokeDashoffset = String(offset);
  }

  // ============ RENDER: QUESTION ============
  function renderQuestion() {
    const q = getQuestion(state.current);
    const mod = getModule(q.module);
    const answer = state.answers[q.id];

    // Header
    el.moduleLabel.textContent = `Estágio ${mod.id} · ${mod.name}`;
    el.questionCounter.textContent = `Questão ${state.current + 1} de ${QUESTIONS.length}`;
    el.questionId.textContent = `Q${String(q.id).padStart(2, "0")}`;
    el.questionTag.textContent = q.origin === "original-guia"
      ? "Banco original do guia"
      : "Questão original (cobertura ampliada)";

    // Stem
    el.questionStem.textContent = q.stem;

    // Options
    el.optionsList.innerHTML = "";
    const letters = ["A", "B", "C", "D", "E"];
    q.options.forEach((optText, idx) => {
      const optBtn = document.createElement("button");
      optBtn.type = "button";
      optBtn.className = "option";
      optBtn.setAttribute("role", "radio");
      optBtn.setAttribute("aria-checked", "false");
      optBtn.setAttribute("data-index", String(idx));

      optBtn.innerHTML = `
        <span class="option__letter">${letters[idx]}</span>
        <span class="option__text">${escapeHtml(optText)}</span>
      `;

      optBtn.addEventListener("click", () => onOptionClick(idx));
      el.optionsList.appendChild(optBtn);
    });

    // Hint
    el.hintText.textContent = q.hint;
    const hintAlreadyShown = !!state.hintsShown[q.id];
    el.hintBox.hidden = !hintAlreadyShown;
    el.hintBtn.setAttribute("aria-expanded", String(hintAlreadyShown));
    el.hintBtn.textContent = hintAlreadyShown ? "Ocultar dica" : "Ver dica";

    // Feedback / answer state
    el.feedbackBox.hidden = true;
    el.feedbackBox.classList.remove("is-correct", "is-wrong");
    el.confirmBtn.disabled = true;
    el.confirmBtn.textContent = "Confirmar resposta";

    if (answer) {
      applyAnsweredVisualState(q, answer);
    }

    // Nav buttons
    el.prevBtn.disabled = state.current === 0;
    el.nextBtn.disabled = state.current === QUESTIONS.length - 1;

    updateActiveModule();
    renderScore();
  }

  function onOptionClick(idx) {
    const q = getQuestion(state.current);
    const answer = state.answers[q.id];
    if (answer) return; // already answered, locked

    const options = el.optionsList.querySelectorAll(".option");
    options.forEach((o, i) => {
      o.classList.toggle("is-selected", i === idx);
      o.setAttribute("aria-checked", i === idx ? "true" : "false");
    });

    el.confirmBtn.disabled = false;
    el.confirmBtn.setAttribute("data-selected", String(idx));
  }

  function onConfirm() {
    const q = getQuestion(state.current);
    if (state.answers[q.id]) return; // already answered

    const selectedAttr = el.confirmBtn.getAttribute("data-selected");
    if (selectedAttr === null) return;
    const selected = Number(selectedAttr);
    const correct = selected === q.correct;

    state.answers[q.id] = { selected, correct };
    saveState();

    applyAnsweredVisualState(q, state.answers[q.id]);
    renderSidebarModules();
    renderScore();

    // If this was the last unanswered question, show result
    const stats = overallStats();
    if (stats.answered === stats.total) {
      setTimeout(showResultModal, 350);
    }
  }

  function applyAnsweredVisualState(q, answer) {
    const options = el.optionsList.querySelectorAll(".option");
    options.forEach((o, i) => {
      o.classList.remove("is-selected");
      o.setAttribute("aria-checked", "false");
      o.classList.add("is-disabled");
      o.disabled = true;

      if (i === q.correct) {
        o.classList.add("is-correct");
      } else if (i === answer.selected) {
        o.classList.add("is-wrong");
      } else {
        o.classList.add("is-faded");
      }
    });

    el.confirmBtn.disabled = true;
    el.confirmBtn.textContent = answer.correct ? "Resposta correta" : "Resposta registrada";

    // Feedback box
    el.feedbackBox.hidden = false;
    el.feedbackBox.classList.add(answer.correct ? "is-correct" : "is-wrong");
    el.feedbackIcon.className = "feedback-box__icon";
    el.feedbackStatus.textContent = answer.correct ? "Correto" : "Incorreto";
    el.feedbackComment.textContent = q.comment;
  }

  // ============ HINT TOGGLE ============
  function onHintToggle() {
    const q = getQuestion(state.current);
    const isHidden = el.hintBox.hidden;
    el.hintBox.hidden = !isHidden;
    el.hintBtn.setAttribute("aria-expanded", String(isHidden));
    el.hintBtn.textContent = isHidden ? "Ocultar dica" : "Ver dica";
    if (isHidden) {
      state.hintsShown[q.id] = true;
      saveState();
    }
  }

  // ============ NAVIGATION ============
  function goToQuestion(index) {
    if (index < 0 || index >= QUESTIONS.length) return;
    state.current = index;
    saveState();
    renderQuestion();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function nextQuestion() {
    goToQuestion(state.current + 1);
  }

  function prevQuestion() {
    goToQuestion(state.current - 1);
  }

  // ============ SIDEBAR (mobile) ============
  let backdropEl = null;

  function ensureBackdrop() {
    if (backdropEl) return backdropEl;
    backdropEl = document.createElement("div");
    backdropEl.className = "sidebar-backdrop";
    backdropEl.addEventListener("click", closeSidebarOnMobile);
    document.body.appendChild(backdropEl);
    return backdropEl;
  }

  function toggleSidebar() {
    const isOpen = el.sidebar.classList.toggle("is-open");
    el.sidebarToggle.setAttribute("aria-expanded", String(isOpen));
    const backdrop = ensureBackdrop();
    backdrop.classList.toggle("is-visible", isOpen);
  }

  function closeSidebarOnMobile() {
    el.sidebar.classList.remove("is-open");
    el.sidebarToggle.setAttribute("aria-expanded", "false");
    if (backdropEl) backdropEl.classList.remove("is-visible");
  }

  // ============ RESULT MODAL ============
  function showResultModal() {
    const stats = overallStats();
    el.finalScore.textContent = String(stats.correct);

    el.moduleBreakdown.innerHTML = "";
    MODULES.forEach((mod) => {
      const mStats = moduleStats(mod.id);
      const pct = mStats.total > 0 ? (mStats.correct / mStats.total) * 100 : 0;
      const row = document.createElement("div");
      row.className = "breakdown-row";
      row.innerHTML = `
        <span class="breakdown-row__name">${escapeHtml(mod.name)}</span>
        <span class="breakdown-row__bar"><span class="breakdown-row__fill" style="width:${pct}%"></span></span>
        <span class="breakdown-row__value">${mStats.correct}/${mStats.total}</span>
      `;
      el.moduleBreakdown.appendChild(row);
    });

    el.resultOverlay.hidden = false;
  }

  function hideResultModal() {
    el.resultOverlay.hidden = true;
  }

  // ============ REVIEW / RESET ============
  function reviewErrors() {
    const idx = findFirstWrong();
    if (idx === -1) {
      // No errors (or nothing answered yet)
      const stats = overallStats();
      if (stats.answered === 0) {
        goToQuestion(0);
      } else {
        // All answered correctly
        flashMessage("Nenhum erro registrado até agora — parabéns!");
      }
      return;
    }
    hideResultModal();
    goToQuestion(idx);
  }

  function flashMessage(msg) {
    // Lightweight non-blocking message via the progress label
    const original = el.progressLabel.textContent;
    el.progressLabel.textContent = msg;
    setTimeout(() => {
      renderScore();
    }, 2200);
  }

  function resetQuiz() {
    const confirmed = window.confirm(
      "Isso vai apagar todas as suas respostas e reiniciar o simulado do zero. Deseja continuar?"
    );
    if (!confirmed) return;

    state.current = 0;
    state.answers = {};
    state.hintsShown = {};
    saveState();
    hideResultModal();
    renderSidebarModules();
    renderQuestion();
  }

  // ============ UTIL ============
  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  // ============ KEYBOARD SHORTCUTS ============
  function onKeyDown(e) {
    // Ignore if modal open and key isn't Escape
    if (!el.resultOverlay.hidden && e.key !== "Escape") return;

    if (e.key === "Escape") {
      hideResultModal();
      return;
    }

    // Number keys 1-5 select options A-E (if not answered yet)
    const q = getQuestion(state.current);
    if (!state.answers[q.id] && ["1", "2", "3", "4", "5"].includes(e.key)) {
      const idx = Number(e.key) - 1;
      if (idx < q.options.length) {
        onOptionClick(idx);
      }
      return;
    }

    if (e.key === "Enter" && !el.confirmBtn.disabled) {
      onConfirm();
      return;
    }

    if (e.key === "ArrowRight" && !el.nextBtn.disabled) {
      nextQuestion();
      return;
    }

    if (e.key === "ArrowLeft" && !el.prevBtn.disabled) {
      prevQuestion();
      return;
    }
  }

  // ============ INIT ============
  function init() {
    loadState();

    // Clamp current index in case question bank size changed
    if (state.current < 0 || state.current >= QUESTIONS.length) {
      state.current = 0;
    }

    renderSidebarModules();
    renderQuestion();

    el.confirmBtn.addEventListener("click", onConfirm);
    el.hintBtn.addEventListener("click", onHintToggle);
    el.prevBtn.addEventListener("click", prevQuestion);
    el.nextBtn.addEventListener("click", nextQuestion);
    el.reviewBtn.addEventListener("click", reviewErrors);
    el.modalReviewBtn.addEventListener("click", reviewErrors);
    el.resetBtn.addEventListener("click", resetQuiz);
    el.modalCloseBtn.addEventListener("click", hideResultModal);
    el.sidebarToggle.addEventListener("click", toggleSidebar);

    el.resultOverlay.addEventListener("click", (e) => {
      if (e.target === el.resultOverlay) hideResultModal();
    });

    document.addEventListener("keydown", onKeyDown);
  }

  init();
})();
