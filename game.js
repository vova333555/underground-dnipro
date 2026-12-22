(() => {
  const root = document.querySelector("#sorting-game");
  if (!root) return;
  const labels = {
    uk: { question: "Питання", of: "з", prompt: "Куди відсортуєш?", correct: "Правильно!", wrong: "Спробуй запам’ятати.", auto: "Наступне питання через", finalAuto: "Результат через", seconds: "с.", done: "Гру завершено", score: "Твій результат", again: "Грати ще раз", mixed: "Змішані відходи" },
    en: { question: "Question", of: "of", prompt: "Where does it go?", correct: "Correct!", wrong: "Remember this one.", auto: "Next question in", finalAuto: "Result in", seconds: "s", done: "Game complete", score: "Your score", again: "Play again", mixed: "Mixed waste" }
  };
  let index = 0, score = 0, selected = null, finished = false, timer = null, countdownTimer = null;
  const lang = () => document.documentElement.lang === "en" ? "en" : "uk";
  const clearTimer = () => {
    if (timer !== null) clearTimeout(timer);
    if (countdownTimer !== null) clearInterval(countdownTimer);
    timer = null; countdownTimer = null;
  };
  const onGamePage = () => !document.querySelector("#game").hidden;

  function advance() {
    clearTimer();
    if (selected === null || finished) return;
    if (index === APP_DATA.quiz.length - 1) finished = true;
    else index++;
    selected = null;
    render(true);
  }
  function schedule() {
    clearTimer();
    if (selected === null || finished || !onGamePage()) return;
    const deadline = Date.now() + 3000;
    countdownTimer = setInterval(() => {
      const count = root.querySelector("[data-countdown]");
      if (count) count.textContent = Math.max(1, Math.ceil((deadline - Date.now()) / 1000));
    }, 100);
    timer = setTimeout(advance, 3000);
  }
  function render(focus = false) {
    const language = lang(), l = labels[language], total = APP_DATA.quiz.length;
    if (finished) {
      root.innerHTML = `<div class="game-result">
        <div class="game-result-icon" aria-hidden="true">♻</div>
        <p class="game-kicker">${l.done}</p><h3 tabindex="-1">${l.score}</h3>
        <strong class="game-final-score">${score} / ${total}</strong>
        <button type="button" class="button primary" data-game-action="restart">${l.again}</button>
      </div>`;
    } else {
      const q = APP_DATA.quiz[index], answered = selected !== null;
      const options = APP_DATA.categories.filter(c => c.id !== "all").map(c =>
        `<button type="button" class="game-option${answered && c.id === selected ? " chosen" : ""}" data-bin="${c.id}" ${answered ? "disabled" : ""}>${c.id === "other" ? l.mixed : c[language]}</button>`
      ).join("");
      root.innerHTML = `<div class="game-question">
        <div class="game-counter">${l.question} ${index + 1} ${l.of} ${total}</div>
        <progress class="game-progress" value="${index + 1}" max="${total}" aria-label="${l.question}"></progress>
        <div class="game-emoji" aria-hidden="true">${q.emoji}</div>
        <h3 tabindex="-1">${q[language]}</h3><p class="game-prompt">${l.prompt}</p>
        <div class="game-options">${options}</div>
        ${answered ? `<div class="game-feedback" role="status" tabindex="-1"><strong>${selected === q.answer ? l.correct : l.wrong}</strong> ${language === "uk" ? q.whyUk : q.whyEn}
          <p>${index === total - 1 ? l.finalAuto : l.auto} <span aria-hidden="true"><span data-countdown>3</span> ${l.seconds}</span></p></div>` : ""}
      </div>`;
    }
    if (focus) root.querySelector("h3")?.focus({ preventScroll: true });
  }
  root.addEventListener("click", event => {
    const bin = event.target.closest("[data-bin]");
    if (bin && selected === null && !finished) {
      selected = bin.dataset.bin;
      if (selected === APP_DATA.quiz[index].answer) {
        score++;
        advance();
        return;
      }
      render();
      root.querySelector(".game-feedback")?.focus({ preventScroll: true });
      schedule();
      return;
    }
    const action = event.target.closest("[data-game-action]")?.dataset.gameAction;
    if (action === "restart") {
      clearTimer();
      index = 0; score = 0; selected = null; finished = false;
      render(true);
    }
  });
  document.querySelector("#language").addEventListener("change", () => render());
  window.addEventListener("hashchange", () => { if (onGamePage()) schedule(); else clearTimer(); });
  render();
})();

