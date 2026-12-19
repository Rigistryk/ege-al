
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
      "Химия — 1 июня 2027 года, биология — 15 июня 2027 года. После диагностики определим приоритетные темы.";
    return;
  }

  if (page === "chemistry") {
    renderChemistryLessons();
    return;
  }

  if (page === "biology") {
    title.textContent = "Биология";
    description.textContent =
      "Теория, задания ЕГЭ и подробные объяснения.";
    detail.querySelector(".notice").textContent =
      "Материалы по биологии скоро появятся.";
    return;
  }

  if (page === "tutor") {
    title.textContent = "AI-преподаватель";
    description.textContent =
      "Разбор сложных тем, заданий и ошибок.";
    detail.querySelector(".notice").textContent =
      "Подключение AI-преподавателя добавим отдельным этапом.";
    return;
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
    title: "Строение атома и электронные конфигурации",
    theory: "Атом состоит из ядра и электронной оболочки. В ядре находятся протоны и нейтроны. Электроны распределяются по энергетическим уровням и подуровням. Порядковый номер элемента равен числу протонов и электронов в нейтральном атоме.",
    fact: "Максимальное число электронов на уровне определяется формулой 2n².",
    question: "Сколько электронов находится на внешнем уровне атома серы?",
    options: ["2", "4", "6", "8"],
    answer: 2,
    explanation: "Электронная конфигурация серы: 2, 8, 6. На внешнем уровне 6 электронов."
  },
  {
    title: "Периодический закон и таблица Менделеева",
    theory: "Свойства химических элементов и образуемых ими веществ периодически зависят от заряда ядра атома. В периоде слева направо обычно усиливаются неметаллические свойства, в группе сверху вниз усиливаются металлические свойства.",
    fact: "Номер периода показывает число занятых электронных уровней у атома.",
    question: "Какой элемент обладает наиболее выраженными металлическими свойствами?",
    options: ["Na", "Mg", "Al", "Si"],
    answer: 0,
    explanation: "В третьем периоде металлические свойства ослабевают слева направо. Натрий расположен левее остальных элементов."
  },
  {
    title: "Химическая связь",
    theory: "Основные типы связи: ионная, ковалентная полярная, ковалентная неполярная и металлическая. Ковалентная связь образуется общими электронными парами.",
    fact: "В Cl₂ связь неполярная, в HCl — полярная, в NaCl — ионная.",
    question: "Какой тип связи характерен для молекулы HCl?",
    options: ["Ионная", "Металлическая", "Ковалентная неполярная", "Ковалентная полярная"],
    answer: 3,
    explanation: "Атомы водорода и хлора имеют разную электроотрицательность, поэтому связь полярная."
  },
  {
    title: "Классификация неорганических веществ",
    theory: "Основные классы неорганических веществ: оксиды, основания, кислоты и соли. Оксиды состоят из двух элементов, один из которых кислород. Основания содержат гидроксогруппы OH.",
    fact: "CaO — оксид, NaOH — основание, H₂SO₄ — кислота, CaCO₃ — соль.",
    question: "К какому классу относится CaCO₃?",
    options: ["Кислота", "Соль", "Основание", "Оксид"],
    answer: 1,
    explanation: "CaCO₃ — карбонат кальция, соль угольной кислоты."
  },
  {
    title: "Кислоты, основания и соли",
    theory: "Кислоты в водных растворах образуют ионы водорода. Основания содержат гидроксид-ионы. Соли состоят из катионов металлов или аммония и анионов кислотных остатков.",
    fact: "Кислота + основание → соль + вода — реакция нейтрализации.",
    question: "Какой продукт образуется при реакции HCl + NaOH?",
    options: ["NaCl и H₂O", "Na₂O и H₂", "Na и Cl₂", "NaH и O₂"],
    answer: 0,
    explanation: "HCl + NaOH → NaCl + H₂O. Это реакция нейтрализации."
  },
  {
    title: "Окислительно-восстановительные реакции",
    theory: "Окисление — отдача электронов и повышение степени окисления. Восстановление — присоединение электронов и понижение степени окисления.",
    fact: "Окислитель принимает электроны, восстановитель отдаёт электроны.",
    question: "Как изменяется степень окисления серы при переходе S⁰ → S²⁻?",
    options: ["Повышается", "Понижается", "Не меняется", "Сначала повышается"],
    answer: 1,
    explanation: "Сера принимает два электрона, степень окисления уменьшается с 0 до −2."
  },
  {
    title: "Химические реакции",
    theory: "По изменению состава веществ реакции делятся на соединение, разложение, замещение и обмен. По тепловому эффекту реакции бывают экзотермическими и эндотермическими.",
    fact: "AB → A + B — общая схема реакции разложения.",
    question: "К какому типу относится реакция CaCO₃ → CaO + CO₂?",
    options: ["Соединения", "Разложения", "Замещения", "Обмена"],
    answer: 1,
    explanation: "Из одного вещества образуются два новых вещества. Это реакция разложения."
  },
  {
    title: "Скорость химической реакции",
    theory: "Скорость реакции зависит от природы реагентов, концентрации, температуры, площади поверхности соприкосновения веществ и наличия катализатора.",
    fact: "При повышении температуры скорость большинства реакций увеличивается.",
    question: "Как обычно изменяется скорость реакции при повышении температуры?",
    options: ["Уменьшается", "Увеличивается", "Не меняется", "Всегда становится нулевой"],
    answer: 1,
    explanation: "При нагревании возрастает энергия и число эффективных столкновений частиц."
  },
  {
    title: "Химическое равновесие",
    theory: "Химическое равновесие устанавливается в обратимых реакциях, когда скорости прямой и обратной реакций равны. Изменение условий может сместить равновесие.",
    fact: "Повышение давления смещает равновесие в сторону меньшего количества газообразных молекул.",
    question: "Куда сместится равновесие N₂ + 3H₂ ⇄ 2NH₃ при повышении давления?",
    options: ["Влево", "Вправо", "Не изменится", "Реакция остановится"],
    answer: 1,
    explanation: "Слева 4 моль газов, справа 2 моль. Повышение давления смещает равновесие вправо."
  },
  {
    title: "Расчёты по химическим формулам",
    theory: "Количество вещества рассчитывают по формуле n = m / M, где m — масса, M — молярная масса. Также используют формулы для расчёта массовой доли элемента и выхода продукта.",
    fact: "Молярная масса CO₂ равна 44 г/моль.",
    question: "Какое количество вещества содержится в 22 г CO₂?",
    options: ["0,25 моль", "0,5 моль", "1 моль", "2 моль"],
    answer: 1,
    explanation: "n = 22 / 44 = 0,5 моль."
  },
  {
    title: "Металлы и их свойства",
    theory: "Металлы обычно обладают металлической связью, проводят электрический ток и тепло. Для многих металлов характерны реакции с кислотами, кислородом и водой.",
    fact: "Активность металлов можно сравнивать по ряду активности.",
    question: "Какой металл реагирует с разбавленной соляной кислотой?",
    options: ["Cu", "Ag", "Zn", "Au"],
    answer: 2,
    explanation: "Цинк расположен в ряду активности до водорода и вытесняет его из разбавленной кислоты."
  },
  {
    title: "Неметаллы и их соединения",
    theory: "Неметаллы могут образовывать простые вещества и разнообразные соединения. К важным неметаллам относятся кислород, водород, азот, сера, фосфор, углерод и галогены.",
    fact: "Хлор — сильный окислитель, который реагирует со многими металлами.",
    question: "Какова формула высшего оксида серы?",
    options: ["SO", "SO₂", "SO₃", "S₂O"],
    answer: 2,
    explanation: "В высшем оксиде сера имеет степень окисления +6. Формула — SO₃."
  }
];
const chemistryTasks = [
  {
    topic: "Строение атома и электронные конфигурации",
    tasks: [
      {
        question: "Сколько электронов на внешнем уровне атома серы?",
        options: ["2", "4", "6", "8"],
        answer: 2,
        explanation: "Сера: 2, 8, 6. На внешнем уровне шесть электронов."
      },
      {
        question: "Какое число протонов у атома хлора?",
        options: ["7", "17", "18", "35"],
        answer: 1,
        explanation: "Порядковый номер хлора — 17. Он равен числу протонов."
      },
      {
        question: "Сколько электронных уровней у атома натрия?",
        options: ["1", "2", "3", "4"],
        answer: 2,
        explanation: "Натрий находится в третьем периоде, поэтому имеет три занятых уровня."
      }
    ]
  },
  {
    topic: "Периодический закон и таблица Менделеева",
    tasks: [
      {
        question: "Какой элемент имеет порядковый номер 8?",
        options: ["Азот", "Кислород", "Углерод", "Фтор"],
        answer: 1,
        explanation: "Кислород имеет порядковый номер 8."
      },
      {
        question: "Сколько электронов на внешнем уровне у магния?",
        options: ["1", "2", "6", "8"],
        answer: 1,
        explanation: "Магний находится во второй группе главной подгруппы."
      },
      {
        question: "Какой элемент является щелочным металлом?",
        options: ["Кальций", "Натрий", "Алюминий", "Кремний"],
        answer: 1,
        explanation: "Натрий относится к щелочным металлам."
      }
    ]
  },
  {
    topic: "Химическая связь",
    tasks: [
      {
        question: "Какая связь в молекуле H₂?",
        options: ["Ионная", "Ковалентная полярная", "Ковалентная неполярная", "Металлическая"],
        answer: 2,
        explanation: "Одинаковые атомы водорода образуют неполярную связь."
      },
      {
        question: "Какая связь в NaCl?",
        options: ["Ионная", "Металлическая", "Ковалентная неполярная", "Водородная"],
        answer: 0,
        explanation: "В NaCl связь ионная."
      },
      {
        question: "Какая связь характерна для HCl?",
        options: ["Ионная", "Ковалентная полярная", "Металлическая", "Ковалентная неполярная"],
        answer: 1,
        explanation: "Разная электроотрицательность атомов создаёт полярную связь."
      }
    ]
  },
  {
    topic: "Классификация неорганических веществ",
    tasks: [
      {
        question: "К какому классу относится CaO?",
        options: ["Кислота", "Соль", "Оксид", "Основание"],
        answer: 2,
        explanation: "CaO — оксид кальция."
      },
      {
        question: "К какому классу относится NaOH?",
        options: ["Основание", "Кислота", "Оксид", "Соль"],
        answer: 0,
        explanation: "NaOH — гидроксид натрия, основание."
      },
      {
        question: "К какому классу относится CaCO₃?",
        options: ["Оксид", "Соль", "Кислота", "Основание"],
        answer: 1,
        explanation: "CaCO₃ — соль угольной кислоты."
      }
    ]
  },
  {
    topic: "Кислоты, основания и соли",
    tasks: [
      {
        question: "Какова формула серной кислоты?",
        options: ["HCl", "HNO₃", "H₂SO₄", "H₂CO₃"],
        answer: 2,
        explanation: "Формула серной кислоты — H₂SO₄."
      },
      {
        question: "Какой продукт образуется при нейтрализации HCl раствором NaOH?",
        options: ["NaCl и H₂O", "Na₂O и H₂", "Na и Cl₂", "NaH и O₂"],
        answer: 0,
        explanation: "HCl + NaOH → NaCl + H₂O."
      },
      {
        question: "Какой ион характерен для щелочных растворов?",
        options: ["H⁺", "OH⁻", "Cl⁻", "SO₄²⁻"],
        answer: 1,
        explanation: "Щелочная среда характеризуется наличием гидроксид-ионов OH⁻."
      }
    ]
  },
  {
    topic: "Окислительно-восстановительные реакции",
    tasks: [
      {
        question: "Что происходит при окислении?",
        options: ["Присоединение электронов", "Отдача электронов", "Образование воды", "Растворение"],
        answer: 1,
        explanation: "Окисление — отдача электронов."
      },
      {
        question: "Как изменяется степень окисления серы S⁰ → S²⁻?",
        options: ["Повышается", "Понижается", "Не меняется", "Становится +2"],
        answer: 1,
        explanation: "Сера принимает два электрона, степень окисления понижается."
      },
      {
        question: "Кто принимает электроны в ОВР?",
        options: ["Восстановитель", "Окислитель", "Катализатор", "Растворитель"],
        answer: 1,
        explanation: "Окислитель принимает электроны и восстанавливается."
      }
    ]
  },
  {
    topic: "Химические реакции",
    tasks: [
      {
        question: "CaCO₃ → CaO + CO₂ — это реакция:",
        options: ["Соединения", "Разложения", "Замещения", "Обмена"],
        answer: 1,
        explanation: "Из одного вещества образуются два — реакция разложения."
      },
      {
        question: "2Mg + O₂ → 2MgO — это реакция:",
        options: ["Соединения", "Разложения", "Замещения", "Обмена"],
        answer: 0,
        explanation: "Из двух веществ образуется одно сложное вещество."
      },
      {
        question: "Как называется реакция с выделением теплоты?",
        options: ["Эндотермическая", "Экзотермическая", "Обратная", "Ионная"],
        answer: 1,
        explanation: "Экзотермические реакции сопровождаются выделением теплоты."
      }
    ]
  },
  {
    topic: "Скорость химической реакции",
    tasks: [
      {
        question: "Как обычно влияет повышение температуры на скорость реакции?",
        options: ["Увеличивает", "Уменьшает", "Не влияет", "Останавливает"],
        answer: 0,
        explanation: "При повышении температуры возрастает число эффективных столкновений."
      },
      {
        question: "Что такое катализатор?",
        options: ["Продукт реакции", "Вещество, изменяющее скорость реакции", "Растворитель", "Осадок"],
        answer: 1,
        explanation: "Катализатор изменяет скорость реакции и не расходуется в суммарном процессе."
      },
      {
        question: "Как влияет увеличение концентрации реагентов на скорость реакции?",
        options: ["Обычно увеличивает", "Всегда уменьшает", "Не влияет", "Прекращает реакцию"],
        answer: 0,
        explanation: "При большей концентрации чаще происходят столкновения частиц."
      }
    ]
  },
  {
    topic: "Химическое равновесие",
    tasks: [
      {
        question: "Что происходит при химическом равновесии?",
        options: ["Реакции прекращаются", "Скорости прямой и обратной реакций равны", "Исчезают реагенты", "Температура равна нулю"],
        answer: 1,
        explanation: "При равновесии скорости прямой и обратной реакций равны."
      },
      {
        question: "Куда сместится равновесие N₂ + 3H₂ ⇄ 2NH₃ при повышении давления?",
        options: ["Влево", "Вправо", "Не изменится", "Реакция прекратится"],
        answer: 1,
        explanation: "Справа меньше молей газа, поэтому давление смещает равновесие вправо."
      },
      {
        question: "Как называется принцип, описывающий смещение равновесия?",
        options: ["Закон Авогадро", "Принцип Ле Шателье", "Закон сохранения массы", "Закон Бойля"],
        answer: 1,
        explanation: "Принцип Ле Шателье описывает ответ равновесной системы на изменение условий."
      }
    ]
  },
  {
    topic: "Расчёты по химическим формулам",
    tasks: [
      {
        question: "Какова молярная масса CO₂?",
        options: ["28 г/моль", "32 г/моль", "44 г/моль", "48 г/моль"],
        answer: 2,
        explanation: "12 + 16 × 2 = 44 г/моль."
      },
      {
        question: "Сколько молей содержится в 22 г CO₂?",
        options: ["0,25", "0,5", "1", "2"],
        answer: 1,
        explanation: "n = m/M = 22/44 = 0,5 моль."
      },
      {
        question: "Как найти массу вещества?",
        options: ["m = n × M", "m = n/M", "m = M/n", "m = V/n"],
        answer: 0,
        explanation: "Масса равна произведению количества вещества на молярную массу."
      }
    ]
  },
  {
    topic: "Металлы и их свойства",
    tasks: [
      {
        question: "Какой металл реагирует с разбавленной HCl?",
        options: ["Cu", "Ag", "Zn", "Au"],
        answer: 2,
        explanation: "Цинк расположен до водорода в ряду активности."
      },
      {
        question: "Какой газ выделяется при реакции цинка с HCl?",
        options: ["Кислород", "Водород", "Азот", "Хлор"],
        answer: 1,
        explanation: "Zn + 2HCl → ZnCl₂ + H₂."
      },
      {
        question: "Какой металл является щелочным?",
        options: ["Калий", "Медь", "Железо", "Цинк"],
        answer: 0,
        explanation: "Калий — щелочной металл первой группы."
      }
    ]
  },
  {
    topic: "Неметаллы и их соединения",
    tasks: [
      {
        question: "Какова формула высшего оксида серы?",
        options: ["SO", "SO₂", "SO₃", "S₂O"],
        answer: 2,
        explanation: "В SO₃ степень окисления серы равна +6."
      },
      {
        question: "Какой газ поддерживает горение?",
        options: ["Азот", "Кислород", "Углекислый газ", "Водород"],
        answer: 1,
        explanation: "Кислород поддерживает горение."
      },
      {
        question: "Какова формула аммиака?",
        options: ["NH₃", "NO₂", "N₂O", "HNO₃"],
        answer: 0,
        explanation: "Аммиак имеет формулу NH₃."
      }
    ]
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
  const taskSet = chemistryTasks[index];
  const notice = detail.querySelector(".notice");

  if (!lesson || !taskSet || !taskSet.tasks) {
    notice.innerHTML = `
      <h3>Задания пока недоступны</h3>
      <p>Попробуй открыть тему позже.</p>
      <button class="menu-item" id="backToChemistry">
        Назад к темам
      </button>
    `;

    notice.querySelector("#backToChemistry").onclick =
      renderChemistryLessons;
    return;
  }

  const tasks = taskSet.tasks;
  let currentTask = 0;
  let score = 0;
  let answered = false;

  function renderTask() {
    const task = tasks[currentTask];

    notice.innerHTML = `
      <h2>${lesson.title}</h2>
      <p>Задание ${currentTask + 1} из ${tasks.length}</p>

      <div style="
        height:7px;
        background:#303b50;
        border-radius:10px;
        margin:12px 0 20px;
        overflow:hidden;
      ">
        <div style="
          width:${((currentTask + 1) / tasks.length) * 100}%;
          height:100%;
          background:#9b7cff;
        "></div>
      </div>

      <h3>${task.question}</h3>

      <div id="taskOptions">
        ${task.options.map((option, i) => `
          <label style="
            display:block;
            padding:12px;
            margin:9px 0;
            background:#202b40;
            border-radius:10px;
          ">
            <input
              type="radio"
              name="chemistryAnswer"
              value="${i}"
              style="margin-right:8px"
            >
            ${option}
          </label>
        `).join("")}
      </div>

      <div id="taskFeedback"></div>

      <button
        class="menu-item"
        id="checkChemistryAnswer"
        style="margin-top:15px"
      >
        Проверить ответ
      </button>
    `;

    notice.querySelector("#checkChemistryAnswer").onclick =
      checkAnswer;
  }

  function checkAnswer() {
    if (answered) return;

    const selected = notice.querySelector(
      'input[name="chemistryAnswer"]:checked'
    );

    if (!selected) {
      notice.querySelector("#taskFeedback").innerHTML = `
        <p style="color:#ffbd69">
          Сначала выбери вариант ответа.
        </p>
      `;
      return;
    }

    answered = true;

    const correct =
      Number(selected.value) === tasks[currentTask].answer;

    if (correct) score++;

    notice.querySelector("#taskFeedback").innerHTML = `
      <div style="
        padding:13px;
        margin-top:12px;
        background:#202b40;
        border-radius:10px;
      ">
        <b style="color:${correct ? "#5bd6a2" : "#ff8585"}">
          ${correct ? "Правильно!" : "Ответ неверный"}
        </b>
        <p>${tasks[currentTask].explanation}</p>
      </div>

      <button
        class="menu-item"
        id="nextChemistryTask"
        style="margin-top:12px"
      >
        ${currentTask === tasks.length - 1
          ? "Завершить тему"
          : "Следующее задание"}
      </button>
    `;

    notice.querySelector("#nextChemistryTask").onclick = nextTask;
  }

  function nextTask() {
    if (currentTask < tasks.length - 1) {
      currentTask++;
      answered = false;
      renderTask();
    } else {
      finishLesson();
    }
  }

  function finishLesson() {
    let results = JSON.parse(
      localStorage.getItem("chemistryLessonResults") || "{}"
    );

    results[index] = {
      score: score,
      total: tasks.length,
      date: new Date().toISOString()
    };

    localStorage.setItem(
      "chemistryLessonResults",
      JSON.stringify(results)
    );

    notice.innerHTML = `
      <h2>Тема завершена!</h2>

      <div style="
        padding:20px;
        margin:15px 0;
        background:#202b40;
        border-radius:12px;
        text-align:center;
      ">
        <div style="font-size:32px;font-weight:bold">
          ${score} из ${tasks.length}
        </div>

        <p>
          ${score === tasks.length
            ? "Отличный результат!"
            : score >= 2
              ? "Хорошая работа! Продолжай тренироваться."
              : "Повтори теорию и попробуй ещё раз."}
        </p>
      </div>

      <button class="menu-item" id="backToTopics">
        К списку тем
      </button>
    `;

    notice.querySelector("#backToTopics").onclick =
      renderChemistryLessons;
  }

  renderTask();
}


function showStats() {
  title.textContent = "Мои результаты";
  description.textContent = "";

  const notice = detail.querySelector(".notice");

  const lessonResults = JSON.parse(
    localStorage.getItem("chemistryLessonResults") || "{}"
  );

  const completed = Object.keys(lessonResults).length;

  let correctAnswers = 0;
  let totalAnswers = 0;

  Object.values(lessonResults).forEach(result => {
    correctAnswers += result.score || 0;
    totalAnswers += result.total || 0;
  });

  const percent = totalAnswers
    ? Math.round(correctAnswers / totalAnswers * 100)
    : 0;

  notice.innerHTML = `
    <h3>Общий прогресс</h3>

    <div style="
      padding:15px;
      margin:12px 0;
      background:#202b40;
      border-radius:12px;
    ">
      <p>Пройдено тем химии:
        <b>${completed} из 12</b>
      </p>

      <p>Правильных ответов:
        <b>${correctAnswers} из ${totalAnswers}</b>
      </p>

      <p>Успешность:
        <b>${percent}%</b>
      </p>

      <div style="
        height:9px;
        background:#303b50;
        border-radius:10px;
        overflow:hidden;
        margin-top:12px;
      ">
        <div style="
          width:${percent}%;
          height:100%;
          background:#9b7cff;
        "></div>
      </div>
    </div>

    <h3>Результаты по темам</h3>

    ${
      completed
        ? chemistryLessons.map((lesson, index) => {
            const result = lessonResults[index];

            return result
              ? `
                <div style="
                  padding:12px;
                  margin:9px 0;
                  background:#202b40;
                  border-radius:10px;
                ">
                  <b>${lesson.title}</b>
                  <p>
                    Результат:
                    ${result.score} из ${result.total}
                  </p>
                </div>
              `
              : `
                <div style="
                  padding:12px;
                  margin:9px 0;
                  background:#202b40;
                  border-radius:10px;
                ">
                  ${lesson.title}
                  <p style="color:#a8a8b8">
                    Ещё не пройдена
                  </p>
                </div>
              `;
          }).join("")
        : "<p>Пока нет пройденных тем. Начни тренировку по химии!</p>"
    }

    <h3>Входная диагностика</h3>

    ${
      savedResults
        ? `
          <p>Химия: <b>${savedResults.chemistry} из 4</b></p>
          <p>Биология: <b>${savedResults.biology} из 4</b></p>
          <p>Всего: <b>${savedResults.total} из 8</b></p>

          <h3>Темы для повторения</h3>

          ${
            savedResults.weak && savedResults.weak.length
              ? savedResults.weak.map(t => `<p>• ${t}</p>`).join("")
              : "<p>Ошибок нет! Отличный результат.</p>"
          }

          <button id="retryQuiz" style="
            margin-top:12px;
            padding:12px;
            border:0;
            border-radius:10px;
            background:#8178ff;
            color:white;
          ">
            Пройти диагностику заново
          </button>
        `
        : "<p>Входная диагностика ещё не пройдена.</p>"
    }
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
