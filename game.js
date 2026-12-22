(() => {
  const root = document.querySelector("#sorting-game");
  if (!root) return;
  const labels = {
    uk: { question: "Питання", of: "з", prompt: "Куди відсортуєш?", correct: "Правильно!", wrong: "Спробуй запам’ятати.", next: "Далі", auto: "Наступне питання відкриється автоматично.", finalAuto: "Результат відкриється автоматично.", done: "Гру завершено", score: "Твій результат", again: "Грати ще раз", mixed: "Змішані відходи" },
    en: { question: "Question", of: "of", prompt: "Where does it go?", correct: "Correct!", wrong: "Remember this one.", next: "Next", auto: "The next question opens automatically.", finalAuto: "Your result opens automatically.", done: "Game complete", score: "Your score", again: "Play again", mixed: "Mixed waste" }
  };
  let index = 0, score = 0, selected = null, finished = false, timer = null;
  const lang = () => document.documentElement.lang === "en" ? "en" : "uk";
  const clearTimer = () => { if (timer !== null) clearTimeout(timer); timer = null; };
  const onGamePage = () => location.hash === "#game" && !document.hidden;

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
    if (selected !== null && !finished && onGamePage()) timer = setTimeout(advance, 3500);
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
        ${answered ? `<div class="game-feedback" role="status"><strong>${selected === q.answer ? l.correct : l.wrong}</strong> ${language === "uk" ? q.whyUk : q.whyEn}
          <p>${index === total - 1 ? l.finalAuto : l.auto}</p>
          <button type="button" class="game-next" data-game-action="next">${l.next} →</button></div>` : ""}
      </div>`;
    }
    if (focus) root.querySelector("h3")?.focus({ preventScroll: true });
  }
  root.addEventListener("click", event => {
    const bin = event.target.closest("[data-bin]");
    if (bin && selected === null && !finished) {
      selected = bin.dataset.bin;
      if (selected === APP_DATA.quiz[index].answer) score++;
      render();
      root.querySelector("[data-game-action='next']")?.focus({ preventScroll: true });
      schedule();
      return;
    }
    const action = event.target.closest("[data-game-action]")?.dataset.gameAction;
    if (action === "next") advance();
    if (action === "restart") {
      clearTimer();
      index = 0; score = 0; selected = null; finished = false;
      render(true);
    }
  });
  document.querySelector("#language").addEventListener("change", () => render());
  window.addEventListener("hashchange", () => { if (onGamePage()) schedule(); else clearTimer(); });
  document.addEventListener("visibilitychange", () => { if (onGamePage()) schedule(); else clearTimer(); });
  render();
})();

