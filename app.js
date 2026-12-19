
const questions = [
  {
    subject: "Химия",
    topic: "Строение атома",
    question: "Сколько электронов находится на внешнем энергетическом уровне атома серы?",
    options: ["2", "4", "6", "8"],
    answer: 2,
    explanation: "Сера имеет порядковый номер 16. Электронная конфигурация: 2, 8, 6. На внешнем уровне 6 электронов."
  },
  {
    subject: "Химия",
    topic: "Реакции ионного обмена",
    question: "Какое вещество образуется при смешивании растворов BaCl₂ и Na₂SO₄?",
    options: ["BaSO₄", "NaCl", "BaO", "SO₂"],
    answer: 0,
    explanation: "Образуется белый нерастворимый осадок BaSO₄ — сульфат бария."
  },
  {
    subject: "Химия",
    topic: "Окислительно-восстановительные реакции",
    question: "Какой коэффициент необходимо поставить перед CO в уравнении Fe₂O₃ + CO → Fe + CO₂?",
    options: ["1", "2", "3", "4"],
    answer: 2,
    explanation: "Уравнение: Fe₂O₃ + 3CO → 2Fe + 3CO₂."
  },
  {
    subject: "Химия",
    topic: "Расчёты по уравнениям реакций",
    question: "Какое количество вещества CO₂ содержится в 8,8 г углекислого газа?",
    options: ["0,1 моль", "0,2 моль", "0,5 моль", "2 моль"],
    answer: 1,
    explanation: "n = m / M = 8,8 / 44 = 0,2 моль."
  },
  {
    subject: "Биология",
    topic: "Деление клетки",
    question: "Какой результат образуется в результате мейоза из одной исходной клетки?",
    options: [
      "Две диплоидные клетки",
      "Четыре гаплоидные клетки",
      "Две гаплоидные клетки",
      "Четыре диплоидные клетки"
    ],
    answer: 1,
    explanation: "В результате мейоза обычно образуются четыре гаплоидные клетки с уменьшенным вдвое набором хромосом."
  },
  {
    subject: "Биология",
    topic: "Клеточное дыхание",
    question: "Где у эукариот происходит цикл Кребса?",
    options: [
      "В цитоплазме",
      "В ядре",
      "В матриксе митохондрий",
      "В рибосомах"
    ],
    answer: 2,
    explanation: "Цикл Кребса протекает в матриксе митохондрий."
  },
  {
    subject: "Биология",
    topic: "Генетика",
    question: "При скрещивании Aa × Aa какова вероятность появления потомства aa?",
    options: ["0%", "25%", "50%", "75%"],
    answer: 1,
    explanation: "Возможные генотипы: AA, Aa, Aa, aa. Вероятность aa составляет 1/4, или 25%."
  },
  {
    subject: "Биология",
    topic: "Экология",
    question: "Что обычно происходит с численностью жертв при увеличении численности их хищников?",
    options: [
      "Численность жертв увеличивается",
      "Численность жертв уменьшается",
      "Численность всегда остаётся неизменной",
      "Все жертвы сразу исчезают"
    ],
    answer: 1,
    explanation: "При прочих равных условиях увеличение численности хищников может привести к сокращению численности жертв."
  }
];

const detail = document.querySelector("#detail");
const title = document.querySelector("#detail-title");
const description = document.querySelector("#detail-text");

let savedResults = JSON.parse(localStorage.getItem("egeResults") || "null");

function updateProgress() {
  const progress = document.querySelector(".progress-head span");
  const small = document.querySelector(".progress-card small");
  const bar = document.querySelector(".track i");

  if (!savedResults) return;

  progress.textContent = "Диагностика пройдена";
  small.textContent =
    `Химия: ${savedResults.chemistry}/4 · Биология: ${savedResults.biology}/4`;
  bar.style.width =
    `${savedResults.total / questions.length * 100}%`;
}

function showPage(page) {
  detail.classList.remove("hidden");
  detail.scrollIntoView({ behavior: "smooth", block: "start" });

  if (page === "diagnostic") {
    showDiagnostic();
    return;
  }

  if (page === "stats") {
    showStats();
    return;
  }

  if (page === "plan") {
    title.textContent = "План подготовки";
    description.textContent =
      "Твой индивидуальный календарь будет строиться на основании результатов диагностики.";
    detail.querySelector(".notice").textContent =
      "Даты экзаменов 2027: химия — 1 июня, биология — 15 июня. После диагностики определим приоритетные темы.";
    return;
  }
  if (page === "chemistry" || page === "biology") {
  if (page === "chemistry") {
    renderChemistryLessons();
    return;
  }

  title.textContent = "Биология";
  description.textContent =
    "Здесь будут теория, задания ЕГЭ и подробные объяснения.";
  detail.querySelector(".notice").textContent =
    "Учебные материалы по биологии будем добавлять по темам.";
  return;
}
  

  if (page === "tutor") {
    title.textContent = "AI-преподаватель";
    description.textContent =
      "Раздел для объяснения сложных тем, разбора заданий и работы над ошибками.";
    detail.querySelector(".notice").textContent =
      "Подключение настоящего AI-преподавателя добавим отдельным этапом.";
  }
}

function showDiagnostic() {
  title.textContent = "Входная диагностика";
  description.textContent =
    "Ответь на 8 вопросов. Выбирай по одному варианту в каждом задании.";

  detail.querySelector(".notice").innerHTML = `
    <div id="quiz">
      <p><b>Химия — 4 вопроса</b></p>
      ${questions.map((q, i) => `
        <div style="padding:14px 0;border-bottom:1px solid #344158">
          <p><b>${i + 1}. ${q.question}</b></p>
          ${q.options.map((option, j) => `
            <label style="display:flex;gap:9px;padding:9px 0;align-items:center">
              <input type="radio" name="q${i}" value="${j}">
              <span>${option}</span>
            </label>
          `).join("")}
          <div id="explanation${i}"></div>
        </div>
      `).join("")}
      <button id="checkQuiz" style="
        margin-top:18px;width:100%;padding:14px;
        border:0;border-radius:12px;background:#8178ff;
        color:white;font-size:16px;font-weight:bold">
        Проверить ответы
      </button>
      <div id="quizResult"></div>
    </div>
  `;
}

const chemistryLessons = [
  {
    title: "Строение атома",
    theory: "Атом состоит из ядра и электронной оболочки. Ядро содержит протоны и нейтроны. Электроны располагаются на энергетических уровнях. Порядковый номер элемента равен заряду ядра и числу протонов.",
    fact: "Для нейтрального атома число электронов равно числу протонов.",
    question: "Какое число протонов содержит атом хлора с порядковым номером 17?",
    options: ["7", "17", "35", "18"],
    answer: 1,
    explanation: "Порядковый номер хлора равен 17, поэтому в его ядре 17 протонов."
  },
  {
    title: "Химическая связь",
    theory: "Основные типы химической связи: ковалентная неполярная, ковалентная полярная, ионная и металлическая. Ковалентная связь образуется за счёт общих электронных пар.",
    fact: "В молекуле H₂ связь ковалентная неполярная, а в HCl — ковалентная полярная.",
    question: "Какой тип связи в молекуле Cl₂?",
    options: ["Ионная", "Металлическая", "Ковалентная неполярная", "Ковалентная полярная"],
    answer: 2,
    explanation: "Атомы хлора одинаковые, поэтому общая электронная пара распределена между ними равномерно."
  },
  {
    title: "Классификация веществ",
    theory: "Неорганические вещества подразделяют на простые и сложные. Основные классы сложных веществ: оксиды, кислоты, основания и соли.",
    fact: "NaOH — основание, H₂SO₄ — кислота, CaO — оксид.",
    question: "К какому классу относится CaCO₃?",
    options: ["Кислота", "Соль", "Основание", "Оксид"],
    answer: 1,
    explanation: "CaCO₃ — карбонат кальция, соль угольной кислоты."
  },
  {
    title: "Окислительно-восстановительные реакции",
    theory: "Окисление — отдача электронов и повышение степени окисления. Восстановление — присоединение электронов и понижение степени окисления.",
    fact: "Окислитель принимает электроны, восстановитель отдаёт электроны.",
    question: "Как изменяется степень окисления серы при переходе S⁰ → S²⁻?",
    options: ["Повышается", "Понижается", "Не меняется", "Сначала повышается"],
    answer: 1,
    explanation: "Степень окисления уменьшается с 0 до −2. Сера принимает два электрона и восстанавливается."
  },
  {
    title: "Химические реакции",
    theory: "По числу и составу реагентов и продуктов различают реакции соединения, разложения, замещения и обмена.",
    fact: "AB + C → AC + B — общая схема реакции замещения.",
    question: "К какому типу относится реакция CaCO₃ → CaO + CO₂?",
    options: ["Соединения", "Разложения", "Замещения", "Обмена"],
    answer: 1,
    explanation: "Из одного сложного вещества образуются два вещества. Это реакция разложения."
  }
];

function renderChemistryLessons() {
  title.textContent = "Химия — теория и практика";
  description.textContent = "Изучай темы последовательно и проверяй знания после каждой.";
  
  detail.querySelector(".notice").innerHTML =
    "<b>Учебная программа</b><p>Выбери тему, прочитай теорию и выполни тренировочное задание.</p>";

  const container = document.createElement("div");
  container.style.marginTop = "14px";

  chemistryLessons.forEach((lesson, index) => {
    const button = document.createElement("button");
    button.className = "menu-item";
    button.style.marginTop = "9px";
    button.innerHTML = `
      <span>⚗️</span>
      <div>
        <b>${index + 1}. ${lesson.title}</b>
        <small>Теория и тренировочное задание</small>
      </div>
      <strong>›</strong>
    `;
    button.addEventListener("click", () => openChemistryLesson(index));
    container.appendChild(button);
  });

  detail.appendChild(container);
}

function openChemistryLesson(index) {
  const lesson = chemistryLessons[index];

  title.textContent = lesson.title;
  description.textContent = "Изучение темы";

  detail.querySelector(".notice").innerHTML = `
    <h3>Теория</h3>
    <p>${lesson.theory}</p>
    <div style="padding:12px;background:#202b40;border-radius:10px">
      <b>Важно запомнить</b>
      <p>${lesson.fact}</p>
    </div>
    <h3 style="margin-top:20px">Проверка знаний</h3>
    <p>${lesson.question}</p>
    <div id="lesson-options"></div>
    <div id="lesson-result"></div>
    <button id="lesson-back" style="
      margin-top:15px;padding:12px;width:100%;
      background:#8178ff;color:white;border:0;border-radius:10px">
      Назад к темам
    </button>
  `;

  const options = document.querySelector("#lesson-options");

  lesson.options.forEach((option, i) => {
    const label = document.createElement("label");
    label.style.cssText =
      "display:flex;gap:10px;padding:11px 0;align-items:center";

    const input = document.createElement("input");
    input.type = "radio";
    input.name = "lessonAnswer";
    input.value = i;

    label.append(input, document.createTextNode(option));
    options.appendChild(label);
  });

  const check = document.createElement("button");
  check.textContent = "Проверить ответ";
  check.style.cssText =
    "padding:12px;width:100%;background:#6558d9;color:white;border:0;border-radius:10px;margin-top:12px";

  options.appendChild(check);

  check.addEventListener("click", () => {
    const selected = document.querySelector(
      'input[name="lessonAnswer"]:checked'
    );

    const result = document.querySelector("#lesson-result");

    if (!selected) {
      result.textContent = "Сначала выбери ответ.";
      return;
    }

    const correct = Number(selected.value) === lesson.answer;

    result.innerHTML = `
      <div style="padding:13px;margin-top:12px;background:#202b40;border-radius:10px">
        <b style="color:${correct ? "#5bd6a2" : "#ff8585"}">
          ${correct ? "Правильно!" : "Ответ неверный"}
        </b>
        <p>Правильный ответ: ${lesson.options[lesson.answer]}</p>
        <p>${lesson.explanation}</p>
      </div>
    `;

    check.disabled = true;
  });

  document.querySelector("#lesson-back").addEventListener(
    "click",
    renderChemistryLessons
  );
}

function showStats() {
  title.textContent = "Мои результаты";
  description.textContent = "";

  if (!savedResults) {
    detail.querySelector(".notice").textContent =
      "Пока нет результатов. Сначала пройди входную диагностику.";
    return;
  }

  detail.querySelector(".notice").innerHTML = `
    <h3>Результаты диагностики</h3>
    <p>Химия: <b>${savedResults.chemistry} из 4</b></p>
    <p>Биология: <b>${savedResults.biology} из 4</b></p>
    <p>Всего: <b>${savedResults.total} из 8</b></p>
    <h3>Темы для повторения</h3>
    ${savedResults.weak.length
      ? savedResults.weak.map(t => `<p>• ${t}</p>`).join("")
      : "<p>Ошибок нет! Отличный результат.</p>"}
    <button id="retryQuiz" style="
      margin-top:12px;padding:12px;border:0;
      border-radius:10px;background:#8178ff;color:white">
      Пройти диагностику заново
    </button>
  `;
}

detail.addEventListener("click", event => {
  if (event.target.id === "checkQuiz") {
    const answers = questions.map((q, i) => {
      const selected = document.querySelector(`input[name="q${i}"]:checked`);
      return selected ? Number(selected.value) : null;
    });

    if (answers.includes(null)) {
      document.querySelector("#quizResult").innerHTML =
        "<p style='color:#ffb86b'>Ответь на все 8 вопросов.</p>";
      return;
    }

    let chemistry = 0;
    let biology = 0;
    const weak = [];

    questions.forEach((q, i) => {
      const correct = answers[i] === q.answer;

      if (correct && q.subject === "Химия") chemistry++;
      if (correct && q.subject === "Биология") biology++;
      if (!correct) weak.push(q.topic);

      const explanation = document.querySelector(`#explanation${i}`);
      explanation.innerHTML = `
        <p style="color:${correct ? "#5bd6a2" : "#ff8585"}">
          ${correct ? "Верно!" : "Неверно."}
          ${q.explanation}
        </p>
      `;
    });

    savedResults = {
      chemistry,
      biology,
      total: chemistry + biology,
      weak
    };

    localStorage.setItem("egeResults", JSON.stringify(savedResults));
    updateProgress();

    document.querySelector("#quizResult").innerHTML = `
      <div style="margin-top:18px;padding:15px;background:#202b40;border-radius:12px">
        <h3>Твой результат</h3>
        <p>Химия: <b>${chemistry}/4</b></p>
        <p>Биология: <b>${biology}/4</b></p>
        <p>Всего: <b>${chemistry + biology}/8</b></p>
        <p>Ошибок: ${8 - chemistry - biology}</p>
        <p>Темы для повторения: ${
          weak.length ? weak.join(", ") : "ошибок нет"
        }</p>
        <button id="retryQuiz" style="
          padding:12px;border:0;border-radius:10px;
          background:#8178ff;color:white">
          Пройти заново
        </button>
      </div>
    `;

    document.querySelector("#checkQuiz").disabled = true;
  }

  if (event.target.id === "retryQuiz") {
    showDiagnostic();
  }
});

document.querySelectorAll("[data-page]").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.page);
  });
});

document.querySelector("#back").addEventListener("click", () => {
  detail.classList.add("hidden");
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

updateProgress();
