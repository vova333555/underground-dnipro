(() => {
  const root = document.querySelector("#steps-quiz");
  if (!root) return;

  const questions = [
    {
      uk: ["З чого найпростіше почати вдома?", ["Одразу сортувати всі матеріали", "Обрати 1–2 види відходів і підготувати місце", "Купити багато контейнерів"], 1, "Почни з одного чи двох видів, які часто з’являються вдома. Підійде коробка або окремий пакет."],
      en: ["What is the easiest way to start at home?", ["Sort every material at once", "Choose 1–2 waste types and make space for them", "Buy lots of bins"], 1, "Start with one or two types you often throw away. A box or separate bag is enough."]
    },
    {
      uk: ["Що можна підготувати до сортування першим?", ["Чистий папір і порожні пляшки", "Брудні серветки та підгузки", "Усі відходи разом"], 0, "Чистий сухий папір і порожні пляшки зручно збирати окремо. Перевір, які матеріали приймають поблизу."],
      en: ["What can you prepare to sort first?", ["Clean paper and empty bottles", "Used tissues and diapers", "All waste together"], 0, "Clean, dry paper and empty bottles are easy to collect separately. Check what your local point accepts."]
    },
    {
      uk: ["Як підготувати тару з-під напою?", ["Залишити в ній рідину", "Спорожнити й за потреби сполоснути", "Змішати із залишками їжі"], 1, "Спорожни тару, прибери залишки та висуши. За можливості зменш її об’єм."],
      en: ["How should you prepare a drink container?", ["Leave liquid inside", "Empty it and rinse if needed", "Mix it with food scraps"], 1, "Empty the container, remove residue and let it dry. Flatten it if appropriate."]
    },
    {
      uk: ["Що робити з використаними батарейками?", ["Класти до паперу", "Викидати зі змішаним сміттям", "Здати у спеціальний пункт збору"], 2, "Батарейки збирай окремо та передавай у пункт, який їх приймає."],
      en: ["What should you do with used batteries?", ["Put them with paper", "Put them in mixed waste", "Take them to a dedicated collection point"], 2, "Keep batteries separate and take them to a collection point that accepts them."]
    },
    {
      uk: ["Що перевірити перед першим візитом на пункт збору?", ["Які матеріали приймають і як їх підготувати", "Лише колір контейнера", "Нічого, усі пункти мають однакові правила"], 0, "Правила пунктів різняться. Перевір перелік матеріалів і вимоги до підготовки перед візитом."],
      en: ["What should you check before your first drop-off?", ["Which materials are accepted and how to prepare them", "Only the bin color", "Nothing, all points have the same rules"], 0, "Collection rules vary. Check accepted materials and preparation requirements before visiting."]
    }
  ];

  let index = 0;
  let answers = [];
  let finished = false;
  const labels = {
    uk: { title: "Квіз для початківців", step: "Питання", of: "з", back: "Назад", next: "Далі", result: "Показати результат", correct: "Правильно!", learn: "Пояснення", done: "Квіз завершено", score: "Правильних відповідей", plan: "Перейти до плану", retry: "Пройти ще раз" },
    en: { title: "Beginner quiz", step: "Question", of: "of", back: "Back", next: "Next", result: "Show result", correct: "Correct!", learn: "Explanation", done: "Quiz complete", score: "Correct answers", plan: "Go to the plan", retry: "Try again" }
  };
  const language = () => document.documentElement.lang === "en" ? "en" : "uk";

  function render(focus = false) {
    const lang = language(), l = labels[lang];
    if (finished) {
      const score = questions.filter((q, i) => answers[i] === q[lang][2]).length;
      root.innerHTML = `<div class="steps-quiz-card">
        <p class="eyebrow">${l.title}</p><h3 tabindex="-1">${l.done}</h3>
        <p>${l.score}: <strong>${score} / ${questions.length}</strong></p>
        <div class="steps-quiz-actions"><button type="button" class="button primary" data-quiz-action="plan">${l.plan}</button>
        <button type="button" class="steps-quiz-secondary" data-quiz-action="restart">${l.retry}</button></div>
      </div>`;
    } else {
      const [question, options, correct, explanation] = questions[index][lang];
      const selected = answers[index];
      const answered = selected !== undefined;
      root.innerHTML = `<div class="steps-quiz-card">
        <p class="eyebrow">${l.title}</p>
        <p class="steps-quiz-count">${l.step} ${index + 1} ${l.of} ${questions.length}</p>
        <progress class="steps-quiz-progress" value="${index + 1}" max="${questions.length}" aria-label="${l.step}"></progress>
        <h3 tabindex="-1">${question}</h3>
        <div class="steps-quiz-options">${options.map((option, i) =>
          `<button type="button" class="steps-quiz-option" data-answer="${i}" aria-pressed="${selected === i}">${option}</button>`
        ).join("")}</div>
        ${answered ? `<p class="steps-quiz-feedback" role="status"><strong>${selected === correct ? l.correct : l.learn}</strong> ${explanation}</p>` : ""}
        <div class="steps-quiz-actions">
          <button type="button" class="steps-quiz-secondary" data-quiz-action="back" ${index === 0 ? "disabled" : ""}>${l.back}</button>
          <button type="button" class="button primary" data-quiz-action="next" ${answered ? "" : "disabled"}>${index === questions.length - 1 ? l.result : l.next}</button>
        </div>
      </div>`;
    }
    if (focus) root.querySelector("h3")?.focus();
  }

  root.addEventListener("click", event => {
    const answer = event.target.closest("[data-answer]");
    if (answer) {
      answers[index] = Number(answer.dataset.answer);
      render();
      root.querySelector(`[data-answer="${answers[index]}"]`)?.focus();
      return;
    }
    const action = event.target.closest("[data-quiz-action]")?.dataset.quizAction;
    if (action === "back" && index > 0) { index--; render(true); }
    if (action === "next" && answers[index] !== undefined) {
      if (index === questions.length - 1) finished = true;
      else index++;
      render(true);
    }
    if (action === "restart") { index = 0; answers = []; finished = false; render(true); }
    if (action === "plan") {
      const heading = document.querySelector("#steps-checklist");
      heading?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      heading?.focus({ preventScroll: true });
    }
  });
  document.querySelector("#language").addEventListener("change", () => render());
  render();
})();

