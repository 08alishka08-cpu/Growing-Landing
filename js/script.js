
const developer = {
  name: "Beksultan",
  position: "Student",
  age: 20,
  projectCount: 3,
  monthsLearning: 3,
  isAvailable: true,
  contacts: {
    email: "Bekush@example.com",
    phone: "+996 777 000 000",
    city: "Бишкек"
  }
};
console.log(developer.name);
console.log(developer.position);


console.log(typeof developer.name);           // "string"
console.log(typeof developer.age);            // "number"
console.log(typeof developer.projectCount);   // "number"
console.log(typeof developer.isAvailable);    // "boolean"



console.log(developer.contacts.email);
console.log(developer.contacts.phone);
console.log(developer.contacts.city);


console.log(developer["name"]);
console.log(developer["contacts"]["city"]);
console.log(developer["contacts"]["email"]);


console.log("Прежняя профессия: " + developer.position);
developer["position"] = "JavaScript Developer";
developer["projectCount"] = developer["projectCount"] + 1;
developer["monthsLearning"] = developer["monthsLearning"] + 2;
console.log(developer.position);
console.log(developer.projectCount);
console.log(developer.monthsLearning);


developer.status = "Учусь и работаю";
developer.contacts["telegram"] = "@student_demo";
console.log(developer.status);
console.log(developer.contacts.telegram);

console.log("name" in developer);              // true
console.log("portfolioUrl" in developer);      // false
console.log("contacts" in developer);          // true
console.log("email" in developer.contacts);    // true



developer.middleName = undefined;
developer.contacts.telegram = null;
console.log("middleName" in developer);                    // true
console.log(developer.middleName === undefined);           // true
console.log("telegram" in developer.contacts);             // true
console.log(developer.contacts.telegram === null);         // true



developer.tempNote = "временная заметка";
delete developer.tempNote;
console.log("tempNote" in developer);   // false
console.log(developer.tempNote);        // undefined



document.querySelector("#developer-name").textContent = "Привет! Я " + developer.name + " 👋";


document.querySelector("#developer-position").textContent = developer.position;


document.querySelector("#developer-city").textContent = "Город: " + developer.contacts.city;
document.querySelector("#developer-email").textContent = "Email: " + developer.contacts.email;


document.querySelector("#stat-projects").textContent = developer.projectCount;
document.querySelector("#stat-experience").textContent = developer.monthsLearning;


if (developer.isAvailable === true) {
  document.querySelector("#developer-availability").textContent = "Открыт к новым проектам";
} else {
  document.querySelector("#developer-availability").textContent = "Сейчас не принимаю проекты";
}


// ЛАБОРАТОРНАЯ №9. Массивы, циклы и динамические карточки

developer.skills = ["HTML", "CSS", "JavaScript", "Git", "Figma"];
console.log(developer.skills);
console.log(typeof developer.skills);   // "object"
console.log(developer.skills[0]);                          // HTML
console.log(developer.skills[2]);                          // JavaScript
console.log(developer.skills[developer.skills.length - 1]); // Figma
const oldSkill = developer.skills[2];
developer.skills[2] = "TypeScript";
console.log("Было: " + oldSkill);              // JavaScript
console.log("Стало: " + developer.skills[2]);  // TypeScript
developer.skills[2] = oldSkill;                // возвращаем "JavaScript" для следующих заданий
document.querySelector("#skills-count").textContent = developer.skills.length;   // 5
const newLength = developer.skills.push("React");
console.log("Новая длина: " + newLength);                                  // 6
console.log("Добавленный элемент: " + developer.skills[developer.skills.length - 1]);  // React
const removedSkill = developer.skills.pop();
console.log("Удалён навык: " + removedSkill);   // React
document.querySelector("#skills-count").textContent = developer.skills.length;   // снова 5
for (let i = 0; i < developer.skills.length; i++) {
  console.log(i + ": " + developer.skills[i]);
}
let counter = 0;
while (counter < developer.skills.length) {
  console.log(developer.skills[counter]);
  counter++;
}

for (const skill of developer.skills) {
  console.log(skill);
}

const skillsList = document.querySelector("#skills-list");
for (let i = 0; i < developer.skills.length; i++) {
  const badge = document.createElement("span");
  badge.textContent = developer.skills[i];
  skillsList.appendChild(badge);
}
developer.services = [
  { icon: "◈", title: "Лендинги", description: "Современные одностраничные сайты с понятной структурой." },
  { icon: "▦", title: "Адаптивная вёрстка", description: "Аккуратные интерфейсы для телефона, планшета и компьютера." },
  { icon: "⌘", title: "Интерактивность", description: "Кнопки, формы и динамические элементы — скоро на JavaScript." }
];
developer.services.push({
  value: "webapp",
  icon: "⚙",
  title: "Веб-приложения",
  description: "Разработка интерактивных веб-приложений."
});

console.log(developer.services[0].title);   // Лендинги
console.log(developer.services.length);     // 3
developer.services.push({
  icon: "⚙",
  title: "Веб-приложения",
  description: "Разработка интерактивных веб-приложений."
});
console.log(developer.services.length);     // 4
const servicesList = document.querySelector("#services-list");

for (let i = 0; i < developer.services.length; i++) {
  const service = developer.services[i];

  const card = document.createElement("article");
  card.classList.add("service-card");
  const icon = document.createElement("span");
  icon.classList.add("service-icon");
  icon.textContent = service.icon;
  const number = document.createElement("span");
  number.classList.add("card-number");
  number.textContent = String(i + 1).padStart(2, "0");
  const title = document.createElement("h3");
  title.textContent = service.title;
  const desc = document.createElement("p");
  desc.textContent = service.description;
  
  // лаба №13 (задание 14): кнопка «Заказать», значение услуги хранится в data-service
  const orderBtn = document.createElement("button");
  orderBtn.classList.add("order-btn");
  orderBtn.type = "button";
  orderBtn.textContent = "Заказать";
  orderBtn.dataset.service = service.value;

  const arrow = document.createElement("span");
  arrow.classList.add("card-arrow");
  arrow.textContent = "↗";

  card.appendChild(icon);
  card.appendChild(number);
  card.appendChild(title);
  card.appendChild(desc);
  card.appendChild(orderBtn);
  card.appendChild(arrow);
 
 

  servicesList.appendChild(card);
}


//  ЛАБОРАТОРНАЯ №10: ФУНКЦИИ 

// 01. Function Declaration без параметров
function sayHello() {
  console.log("Привет, Growing Landing!");
}
sayHello();
sayHello();

// 02. Параметр и аргумент
function greet(name) {
  console.log("Привет, " + name);
}
greet("Айбек");
greet("Алина");

// 03. Несколько параметров
function calculateTotal(price, quantity) {
  return price * quantity;
}
const total = calculateTotal(500, 3);
console.log(total); // 1500

// 04. return для дальнейших вычислений
function calculateDiscount(price, percent) {
  return price - (price * percent) / 100;
}
const finalPrice = calculateDiscount(1000, 15);
console.log(finalPrice); // 850

// 05. console.log() против return
function printNumber() {
  console.log(10);
}
function returnNumber() {
  return 10;
}
const a = printNumber(); // выведет 10, но a === undefined
const b = returnNumber(); // b === 10
console.log(a); // undefined
console.log(b); // 10

// 06. Область видимости
function getDeveloperInfo() {
  const info = developer.name; // developer — из внешней области видимости
  return info;
}
console.log(getDeveloperInfo());


// 07. Function Expression
const getProjectCount = function () {
  return developer.projectCount;
};
console.log(getProjectCount());

// 08. Arrow Function (неявный return)
const getExperience = () => developer.monthsLearning;
console.log(getExperience());

// 09. Три способа объявления
function first() {
  return "JavaScript";
}
const second = function () {
  return "JavaScript";
};
const third = () => "JavaScript";
console.log(first(), second(), third());
// Function Declaration поднимается (hoisting) — браузер создаёт её до выполнения кода,
// поэтому её можно вызвать выше объявления. const-функция создаётся только когда
// выполнение доходит до строки с const (до этого переменная в "temporal dead zone"),
// поэтому вызов раньше даст ReferenceError.

// 10. Массив как аргумент, цикл for
function showSkills(skills) {
  for (let i = 0; i < skills.length; i++) {
    console.log(skills[i]);
  }
}
showSkills(developer.skills);

// 11. Создание одного тега навыка (возвращает элемент, на страницу не добавляет)
function createSkillTag(skill) {
  const tag = document.createElement("span");
  tag.classList.add("skill-badge"); // <-- замени на свой класс из лабораторной №9, если он другой
  tag.textContent = skill;
  return tag;
}

// 12. Вывод навыков на страницу
function renderSkills(skills) {
  const container = document.querySelector("#skills-list");
  container.replaceChildren(); // очистка — нет дубликатов при повторном вызове
  for (let i = 0; i < skills.length; i++) {
    container.appendChild(createSkillTag(skills[i]));
  }
}

// 13. Карточка услуги (5 дочерних элементов)
function createServiceCard(service, index) {
  const card = document.createElement("article");
  card.classList.add("service-card");

  const icon = document.createElement("span");
  icon.classList.add("service-icon");
  icon.textContent = service.icon;

  const number = document.createElement("span");
  number.classList.add("card-number");
  number.textContent = String(index + 1).padStart(2, "0");

  const title = document.createElement("h3");
  title.textContent = service.title;

  const description = document.createElement("p");
  description.textContent = service.description;

  const arrow = document.createElement("span");
  arrow.classList.add("card-arrow");
  arrow.textContent = "↗";

  card.appendChild(icon);
  card.appendChild(number);
  card.appendChild(title);
  card.appendChild(description);
  card.appendChild(arrow);

  return card;
}

// 14. Вывод карточек услуг
function renderServices(services) {
  const container = document.querySelector("#services-list");
  container.replaceChildren();
  for (let i = 0; i < services.length; i++) {
    container.appendChild(createServiceCard(services[i], i));
  }
}

// 15. Добавляем 4-ю услугу ОДИН раз (защита от повторного push) и проверяем проект
if (developer.services.length === 3) {
  developer.services.push({
    icon: "🚀",
    title: "Веб-приложения",
    description: "Разработка интерактивных веб-приложений под задачи бизнеса."
  });
}

renderSkills(developer.skills);
renderServices(developer.services);

// меняем title и рендерим повторно — карточки обновятся без дубликатов
developer.services[3].title = "Веб-приложения под ключ";
renderServices(developer.services);



// ======================================================================
// ЛАБОРАТОРНАЯ №11. События и интерактивность
// ======================================================================

// ===== Задания 2–5: переключатель темы =====
const themeBtn = document.querySelector("#theme-toggle");
if (themeBtn) {
  themeBtn.addEventListener("click", (event) => {
    document.body.classList.toggle("dark-theme");
    const isDark = document.body.classList.contains("dark-theme");
    themeBtn.textContent = isDark ? "☀" : "☾";
    themeBtn.setAttribute("aria-label", isDark ? "Включить светлую тему" : "Включить тёмную тему");
    themeBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
  });
}
console.log(themeBtn);                       // задание 2: элемент найден, не null

themeBtn.addEventListener("click", (event) => {
  console.log(event.type, event.target);     // задание 3: "click" и сама кнопка

  document.body.classList.toggle("dark");    // задание 4: переключаем класс dark у body

  // задание 5: синхронизируем иконку и aria-атрибуты с состоянием темы
  const isDark = document.body.classList.contains("dark");
  themeBtn.textContent = isDark ? "☀" : "☾";
  themeBtn.setAttribute("aria-label", isDark ? "Включить светлую тему" : "Включить тёмную тему");
  themeBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
});

// ===== Задания 6–10: FAQ-аккордеон =====
const faqItems = document.querySelectorAll(".faq-item");
const questions = document.querySelectorAll(".faq-question");
console.log(questions.length);               // задание 6: 3 вопроса
for (const question of questions) {
  console.log(question.textContent.trim());
}

for (const button of questions) {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");            // задание 8: родительский блок
    const wasOpen = item.classList.contains("active");

    // задание 9: сначала закрываем все вопросы
    for (const otherItem of faqItems) {
      const otherButton = otherItem.querySelector(".faq-question");
      otherItem.classList.remove("active");
      otherButton.setAttribute("aria-expanded", "false");
      otherButton.querySelector("span").textContent = "＋";
    }

    // открываем нажатый вопрос, если он был закрыт (повторный клик его закрывает)
    if (!wasOpen) {
      item.classList.add("active");
      button.setAttribute("aria-expanded", "true");       // задание 10
      button.querySelector("span").textContent = "−";
    }
  });
}

// ===== Задания 11–15: слайдер отзывов =====
// Задание 11: массив из трёх учебных (вымышленных) отзывов
const reviews = [
  { text: "«Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!»", author: "Алина М.", rating: 5 },
  { text: "«Понятная структура и аккуратный код. Видно, что автор разбирается в теме.»", author: "Тимур К.", rating: 4 },
  { text: "«Карточки и анимации работают без ошибок, сайт удобно открывать с телефона.»", author: "Айдана С.", rating: 5 }
];
let currentIndex = 0;
console.log(reviews[currentIndex]);

// Задание 12: элементы слайдера и функция renderSlide()
const reviewTextEl = document.querySelector("#review-text");
const reviewAuthorEl = document.querySelector("#review-author");
const reviewStarsEl = document.querySelector(".review-stars");
const reviewAvatarEl = document.querySelector(".review-avatar");
const reviewCounterEl = document.querySelector("#review-counter");

function renderSlide() {
  const review = reviews[currentIndex];
  reviewTextEl.textContent = review.text;
  reviewAuthorEl.textContent = review.author;
  reviewStarsEl.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
  reviewStarsEl.setAttribute("aria-label", "Оценка: " + review.rating + " из 5");
  // инициалы автора: первая буква имени и первая буква фамилии («Алина М.» → «АМ»)
  reviewAvatarEl.textContent = review.author.charAt(0) + review.author.charAt(review.author.indexOf(" ") + 1);
  // счётчик в формате 01 / 03
  reviewCounterEl.textContent =
    String(currentIndex + 1).padStart(2, "0") + " / " + String(reviews.length).padStart(2, "0");
}

// Задание 13: вперёд по кругу 0 → 1 → 2 → 0
function nextSlide() {
  currentIndex = (currentIndex + 1) % reviews.length;
  renderSlide();
}

// Задание 14: назад по кругу 0 → 2 → 1 → 0
function prevSlide() {
  currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
  renderSlide();
}

// Задание 15: подключаем кнопки и один раз рисуем первый отзыв
document.querySelector("#prev-review").addEventListener("click", prevSlide);
document.querySelector("#next-review").addEventListener("click", nextSlide);
renderSlide();




// ЛАБОРАТОРНАЯ №12. Методы массивов и динамическое портфолио
// ======================================================================

// ===== Задание 01. Массив проектов =====
const projects = [
  { id: 1, title: "Creative Studio", description: "Лендинг для креативного агентства с плавной анимацией.", category: "landing", technologies: ["HTML", "CSS"], rating: 5, year: 2026, image: "https://i.pinimg.com/736x/8c/04/71/8c047177d0f193cc924cc755f7b31cba.jpg" },
  { id: 2, title: "Coffee Point", description: "Одностраничный сайт кофейни с меню и картой.", category: "landing", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2025, image: "https://i.pinimg.com/736x/5b/d6/d2/5bd6d2dda0e34094930b3661fa75c7bf.jpg" },
  { id: 3, title: "Fitness Pulse", description: "Лендинг фитнес-клуба с расписанием тренировок.", category: "landing", technologies: ["HTML", "CSS"], rating: 3, year: 2024, image: "https://i.pinimg.com/1200x/e2/f2/91/e2f2916a09e4c873b1774fb1f055852c.jpg" },
  { id: 4, title: "Travel Notes", description: "Страница путешествий с адаптивной галереей.", category: "landing", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2023, image: "https://i.pinimg.com/736x/38/2f/76/382f7694ea29fa7a117223de9972b1a3.jpg" },
  { id: 5, title: "Book Corner", description: "Магазин книг с каталогом и карточками товаров.", category: "shop", technologies: ["HTML", "CSS", "JavaScript"], rating: 5, year: 2025, image: "https://i.pinimg.com/1200x/65/f3/1e/65f31ec2c348348f9d73d90bb529c9da.jpg" },
  { id: 6, title: "Sneaker Hub", description: "Интернет-магазин кроссовок с корзиной.", category: "shop", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2026, image: "https://i.pinimg.com/736x/b4/fb/57/b4fb57825545619f1c01a8e90d793c7e.jpg" },
  { id: 7, title: "Green Market", description: "Магазин фермерских продуктов с доставкой.", category: "shop", technologies: ["HTML", "CSS"], rating: 3, year: 2023, image: "https://i.pinimg.com/736x/eb/17/a6/eb17a6b9f5c8c3e18049bf0fcb2581a0.jpg" },
  { id: 8, title: "Tech Store", description: "Каталог электроники с фильтрами.", category: "shop", technologies: ["HTML", "CSS", "JavaScript"], rating: 5, year: 2024, image: "https://i.pinimg.com/736x/9d/f1/23/9df12328ff3e5b87f8221637654a8712.jpg" },
  { id: 9, title: "Task Planner", description: "Приложение для планирования задач на день.", category: "app", technologies: ["JavaScript", "React"], rating: 5, year: 2026, image: "https://i.pinimg.com/736x/c4/2c/9a/c42c9a0c4ae67883c1041887fc89e6c9.jpg" },
  { id: 10, title: "Weather Now", description: "Погодное приложение с прогнозом на неделю.", category: "app", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2025, image: "https://i.pinimg.com/736x/2e/08/0e/2e080e4a343da585e410eb337c7faf05.jpg" },
  { id: 11, title: "Budget Tracker", description: "Учёт личных расходов с категориями.", category: "app", technologies: ["HTML", "CSS", "JavaScript", "React"], rating: 4, year: 2024, image: "https://i.pinimg.com/736x/af/d6/af/afd6afc86ae780a4b7e21375af78cc0e.jpg" },
  { id: 12, title: "Habit Quest", description: "Трекер привычек в виде небольшой игры.", category: "app", technologies: ["JavaScript"], rating: 3, year: 2023, image: "https://i.pinimg.com/736x/58/3a/2f/583a2f3327f39c62f45f610f50c34573.jpg" }
];
console.log(projects.length);   // 12

// ===== Задание 02. HTML-структура =====
// В index.html: кнопки .category (data-category), select #tech и #sort,
// счётчик #count, пустой контейнер #projects-list, #empty-state и кнопка #show-more.
// Карточек и поля поиска в HTML нет.

// ===== Задание 03. Адаптивное оформление =====
// Всё оформление в css/style.css: Grid для .portfolio-grid, Flexbox для категорий и тегов,
// классы active (выбранная категория) и hidden (скрытие), на узком экране одна колонка.

// ===== Задание 04. Названия проектов (map) =====
const projectTitles = projects.map((project) => project.title);
console.log(projectTitles);
console.log(projectTitles.length === projects.length);   // true

// ===== Задание 05. Проект по ID (find) =====
const foundProject = projects.find((project) => project.id === 3);
console.log(foundProject);                                // объект Fitness Pulse
const missingProject = projects.find((project) => project.id === 99);
console.log(missingProject);                              // undefined
// Ответ: find() вернул undefined, а у undefined нет свойств. Запись missingProject.title
// вызвала бы ошибку TypeError, поэтому сначала проверяем результат условием.
if (missingProject) {
  console.log(missingProject.title);
} else {
  console.log("Проект с таким ID не найден");
}

// ===== Задание 06. Проверка технологии (some, includes) =====
console.log(projects.some((project) => project.technologies.includes("React")));   // true
console.log(projects.some((project) => project.technologies.includes("Vue")));     // false

// ===== Задание 07. Создание карточки =====
function createProjectCard(project) {
  const card = document.createElement("article");
  card.classList.add("project-item");

  const image = document.createElement("img");
  image.classList.add("project-image");
  image.src = project.image;
  image.alt = "Превью проекта «" + project.title + "»";

  const body = document.createElement("div");
  body.classList.add("project-body");

  const title = document.createElement("h3");
  title.classList.add("project-title");
  title.textContent = project.title;

  const description = document.createElement("p");
  description.classList.add("project-desc");
  description.textContent = project.description;

  const tags = document.createElement("div");
  tags.classList.add("project-tags");
  project.technologies.forEach((technology) => {
    const tag = document.createElement("span");
    tag.classList.add("project-tag");
    tag.textContent = technology;
    tags.appendChild(tag);
  });

  const info = document.createElement("div");
  info.classList.add("project-info");

  const rating = document.createElement("span");
  rating.classList.add("project-rating");
  rating.textContent = "★".repeat(project.rating) + "☆".repeat(5 - project.rating);
  rating.setAttribute("aria-label", "Рейтинг " + project.rating + " из 5");

  const year = document.createElement("span");
  year.textContent = project.year;

  info.appendChild(rating);
  info.appendChild(year);

  body.appendChild(title);
  body.appendChild(description);
  body.appendChild(tags);
  body.appendChild(info);

  card.appendChild(image);
  card.appendChild(body);

  return card;
}

// ===== Задание 08. Динамический вывод =====
const projectsContainer = document.querySelector("#projects-list");

function renderProjects(items, limit = 4) {
  projectsContainer.textContent = "";            // очищаем контейнер (без innerHTML)
  items.slice(0, limit).forEach((project) => {
    projectsContainer.appendChild(createProjectCard(project));
  });
}

renderProjects(projects);        // по умолчанию 4 карточки
renderProjects(projects);        // повторный вызов не дублирует карточки

// ===== Задание 09. Категории =====
function filterProjects(items, category = "all") {
  if (category === "all") {
    return items;
  }
  return items.filter((project) => project.category === category);
}

const categoryButtons = document.querySelectorAll(".category");

// ===== Задание 10. Технологии =====
function filterByTechnology(items, technology = "all") {
  if (technology === "all") {
    return items;
  }
  return items.filter((project) => project.technologies.includes(technology));
}

const techSelect = document.querySelector("#tech");

// ===== Задание 11. Сортировка =====
function sortProjects(items, sortBy = "default") {
  const copy = [...items];                       // копия, чтобы не менять исходный массив
  if (sortBy === "title-asc") {
    copy.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortBy === "title-desc") {
    copy.sort((a, b) => b.title.localeCompare(a.title));
  } else if (sortBy === "rating") {
    copy.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === "year") {
    copy.sort((a, b) => b.year - a.year);
  }
  return copy;
}

const sortSelect = document.querySelector("#sort");

// ===== Задание 12. Счётчик =====
const countEl = document.querySelector("#count");

function updateCounter(count) {
  const shown = Math.min(count, limit);
  countEl.textContent = "Найдено: " + count + " из " + projects.length + ". Показано: " + shown;
}

// ===== Задание 13. Показать ещё =====
let limit = 4;
const showMoreBtn = document.querySelector("#show-more");

function showMore() {
  limit = limit + 4;
  updateProjects();{
  const bySearch = searchProjects(projects, query);            // лаба №13: поиск
  const byCategory = filterProjects(bySearch, category);
  const byTechnology = filterByTechnology(byCategory, technology);
  const sorted = sortProjects(byTechnology, sortBy);
  renderProjects(sorted, limit);
  updateCounter(sorted.length);
  updateEmptyState(sorted);
}

}

// ===== Задание 14. Empty State =====
const emptyStateEl = document.querySelector("#empty-state");

function updateEmptyState(items) {
  emptyStateEl.classList.toggle("hidden", items.length > 0);
  showMoreBtn.classList.toggle("hidden", limit >= items.length);
}

// ===== Задание 15. Единое обновление =====
let category = "all";
let technology = "all";
let sortBy = "default";

function updateProjects() {
  const byCategory = filterProjects(projects, category);
  const byTechnology = filterByTechnology(byCategory, technology);
  const sorted = sortProjects(byTechnology, sortBy);
  renderProjects(sorted, limit);
  updateCounter(sorted.length);
  updateEmptyState(sorted);
}

for (const button of categoryButtons) {
  button.addEventListener("click", () => {
    category = button.dataset.category;
    for (const other of categoryButtons) {
      other.classList.remove("active");
      other.setAttribute("aria-pressed", "false");
    }
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    limit = 4;                                   // при смене фильтра лимит сбрасывается
    updateProjects();
  });
}

techSelect.addEventListener("change", () => {
  technology = techSelect.value;
  limit = 4;
  updateProjects();
});

sortSelect.addEventListener("change", () => {
  sortBy = sortSelect.value;
  limit = 4;
  updateProjects();
});

showMoreBtn.addEventListener("click", showMore);

                          



// ======================================================================
// ЛАБОРАТОРНАЯ №13. Формы, RegExp, валидация, поиск. Git и GitHub
// ======================================================================

// ===== Задание 01. Локальный репозиторий =====
// Команды выполняются в терминале (Git Bash) в папке проекта:
//   git --version
//   git config --global user.name "Student Name"
//   git config --global user.email "student@example.com"
//   git init
//   git status
//   git add .
//   git commit -m "Initial Growing Landing project"
// Файл .gitignore лежит в корне проекта.

// ===== Задание 02. Поле поиска =====
const searchInput = document.querySelector("#project-search");
const clearSearchBtn = document.querySelector("#clear-search");
let query = "";

searchInput.addEventListener("input", () => {
  query = searchInput.value;
  limit = 4;                                     // при новом запросе лимит сбрасывается
  updateProjects();
});

clearSearchBtn.addEventListener("click", () => {
  searchInput.value = "";                        // очищаем поле вручную
  query = "";
  limit = 4;
  updateProjects();                              // и обновляем список вручную
  searchInput.focus();
});

// ===== Задание 03. Поиск по названию =====
function searchByTitle(items, text = "") {
  text = text.trim().toLowerCase();
  return items.filter((project) => project.title.toLowerCase().includes(text));
}
console.log(searchByTitle(projects, "STORE").length);   // 1 (Tech Store), регистр не важен
console.log(searchByTitle(projects, "").length);        // 12, пустая строка возвращает всё
console.log(searchByTitle(projects, "qwerty").length);  // 0, совпадений нет

// ===== Задание 04. Поиск по нескольким полям =====
function searchProjects(items, text = "") {
  text = text.trim().toLowerCase();
  return items.filter((project) =>
    project.title.toLowerCase().includes(text) ||
    project.description.toLowerCase().includes(text) ||
    project.technologies.some((tech) => tech.toLowerCase().includes(text))
  );
}
console.log(searchProjects(projects, "  REACT  ").length);  // 2: совпадение только в технологиях
console.log(searchProjects(projects, "фитнес").length);     // 1: совпадение только в описании
console.log(searchProjects(projects, "").length);           // 12

// ===== Задание 05. Единое обновление проектов =====
// Состояние query объявлено выше (задание 02). В updateProjects() (лаба №12) поиск
// применяется первым, затем категория, технология, сортировка, вывод, счётчик и Empty State.
// Все обработчики (поиск, категории, технологии, сортировка, «Показать ещё») вызывают
// одну функцию updateProjects() и сбрасывают limit до 4 (кроме «Показать ещё»).

// ===== Задание 06. Форма обратной связи =====
// Разметка формы в index.html: form#contact-form с novalidate, шесть полей
// (name, email, phone, service, message, agree), у каждого label, id, name и <small> для ошибки.
const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#contact-name");
const nameError = document.querySelector("#name-error");
const emailInput = document.querySelector("#contact-email");
const emailError = document.querySelector("#email-error");
const phoneInput = document.querySelector("#contact-phone");
const phoneError = document.querySelector("#phone-error");
const serviceSelect = document.querySelector("#contact-service");
const serviceError = document.querySelector("#service-error");
const messageInput = document.querySelector("#contact-message");
const messageError = document.querySelector("#message-error");
const messageCount = document.querySelector("#message-count");
const agreeInput = document.querySelector("#contact-agree");
const agreeError = document.querySelector("#agree-error");
const formFeedback = document.querySelector("#form-feedback");

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

// Показывает ошибку или успех у поля и возвращает true, если ошибки нет
function showResult(input, error, message) {
  error.textContent = message;
  input.classList.toggle("invalid", message !== "");
  input.classList.toggle("valid", message === "");
  input.setAttribute("aria-invalid", String(message !== ""));
  return message === "";
}

// ===== Задание 07. Получение данных (обработчик submit) =====
// Один обработчик submit: сначала preventDefault и вывод данных в консоль (задание 07),
// затем он дополняется общей валидацией (задание 13), см. ниже.

// ===== Задание 08. Валидация имени =====
function validateName() {
  const value = nameInput.value.trim();
  let message = "";
  if (value.length === 0) {
    message = "Введите имя";
  } else if (value.length < 2) {
    message = "Имя должно содержать минимум 2 символа";
  } else if (value.length > 50) {
    message = "Имя не должно превышать 50 символов";
  } else if (!nameRe.test(value)) {
    message = "Имя: только буквы, пробел и дефис";
  }
  return showResult(nameInput, nameError, message);
}

// ===== Задание 09. Валидация email =====
function validateEmail() {
  const valid = emailRe.test(emailInput.value.trim());
  return showResult(emailInput, emailError, valid ? "" : "Введите корректный email");
}

// ===== Задание 10. Валидация телефона =====
function validatePhone() {
  const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");
  const valid = phoneRe.test(phone);
  return showResult(phoneInput, phoneError, valid ? "" : "Введите номер в формате +996 (700) 123-456");
}

// ===== Задание 11. Маска телефона =====
phoneInput.addEventListener("input", () => {
  let digits = phoneInput.value.replace(/\D/g, "");   // оставляем только цифры
  if (digits.startsWith("996")) {
    digits = digits.slice(3);                          // убираем код страны (вставка полного номера)
  }
  digits = digits.slice(0, 9);                         // не больше девяти цифр

  // формируем строку по мере ввода
  let result = digits ? `+996 (${digits.slice(0, 3)}` : "";
  if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
  if (digits.length > 6) result += `-${digits.slice(6, 9)}`;

  phoneInput.value = result;                           // при пустом вводе поле очищается
});

// ===== Задание 12. Остальные поля =====
function validateService() {
  const valid = serviceSelect.value !== "";
  return showResult(serviceSelect, serviceError, valid ? "" : "Выберите услугу");
}

function validateMessage() {
  const length = messageInput.value.trim().length;
  let message = "";
  if (length < 10) {
    message = "Сообщение должно содержать минимум 10 символов";
  } else if (length > 500) {
    message = "Сообщение не должно превышать 500 символов";
  }
  return showResult(messageInput, messageError, message);
}

function validateAgreement() {
  return showResult(agreeInput, agreeError, agreeInput.checked ? "" : "Необходимо согласие на обработку данных");
}

// счётчик фактической длины сообщения
messageInput.addEventListener("input", () => {
  messageCount.textContent = messageInput.value.length;
});

// ===== Задание 13. Общая валидация =====
function resetFormState() {
  const fields = [
    [nameInput, nameError], [emailInput, emailError], [phoneInput, phoneError],
    [serviceSelect, serviceError], [messageInput, messageError], [agreeInput, agreeError]
  ];
  for (const [input, error] of fields) {
    error.textContent = "";
    input.classList.remove("invalid", "valid");
    input.removeAttribute("aria-invalid");
  }
  messageCount.textContent = "0";
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();                              // страница не перезагружается

  // каждая проверка вызывается отдельно, поэтому все ошибки видны одновременно
  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isPhoneValid = validatePhone();
  const isServiceValid = validateService();
  const isMessageValid = validateMessage();
  const isAgreementValid = validateAgreement();

  if (!(isNameValid && isEmailValid && isPhoneValid && isServiceValid && isMessageValid && isAgreementValid)) {
    formFeedback.textContent = "Исправьте ошибки в форме.";
    formFeedback.classList.remove("success");
    formFeedback.classList.add("failure");
    return;                                            // при ошибке форму не очищаем
  }

  // задание 07: данные формы как обычный объект
  const data = Object.fromEntries(new FormData(contactForm));
  console.log("Данные формы:", data);

  // локальное подтверждение без сервера
  formFeedback.textContent = "Спасибо, " + data.name + "! Сообщение обработано локально (без сервера).";
  formFeedback.classList.remove("failure");
  formFeedback.classList.add("success");

  contactForm.reset();                                 // очищаем значения
  resetFormState();                                    // очищаем ошибки, стили и счётчик
});

// ===== Задание 14. Связь услуг с формой =====
const orderButtons = document.querySelectorAll(".order-btn");

for (const button of orderButtons) {
  button.addEventListener("click", () => {
    serviceSelect.value = button.dataset.service;      // значение совпадает с option.value
    validateService();
    contactForm.scrollIntoView({ behavior: "smooth", block: "center" });
    nameInput.focus({ preventScroll: true });          // фокус на поле имени без лишнего скачка
  });
}

// ===== Задание 15. Загрузка на GitHub =====
// В корне проекта лежит README.md. Команды (терминал, папка проекта):
//   git remote add origin https://github.com/USERNAME/growing-landing.git
//   git remote -v
//   git branch -M main
//   git push -u origin main
// Если origin уже есть, проверьте его командой git remote -v.

// Начальный вызов после подключения всех событий






// ======================================================================
// ЛАБОРАТОРНАЯ №14. JSON, Storage, таймеры и асинхронность
// ======================================================================

// ----- Вспомогательные функции -----
// Безопасно читает JSON из LocalStorage: при отсутствии ключа или ошибке вернёт fallback
function readJSON(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? "null");
    return value ?? fallback;
  } catch (err) {
    return fallback;                              // повреждённый JSON (SyntaxError)
  }
}

// Заменяет прежний обработчик: наш слушатель срабатывает первым (capture)
// и останавливает старые, поэтому дублей нет. Старые блоки можно не удалять.
function replaceHandler(element, type, handler) {
  element.addEventListener(type, (event) => {
    event.stopImmediatePropagation();
    handler(event);
  }, true);
}

// ===== Задание 01. Работа с JSON =====
const jsonProjects = JSON.stringify(projects);
const restored = JSON.parse(jsonProjects);
console.log(typeof jsonProjects, restored.length);     // string 12
console.log(restored.length === projects.length);      // true

// ===== Задание 02. Работа с LocalStorage =====
// Выполняется на отдельной странице storage-test.html (в окне инкогнито).
// На рабочем сайте clear() не вызываем, чтобы не удалить тему, фильтры и избранное.

// ===== Задание 03. Сохранение темы =====
const themeToggle = document.querySelector(".theme-toggle");

function applyTheme(dark) {
  document.body.classList.toggle("dark", dark);
  themeToggle.textContent = dark ? "☀" : "☾";
  themeToggle.setAttribute("aria-pressed", String(dark));
  themeToggle.setAttribute("aria-label", dark ? "Включить светлую тему" : "Включить тёмную тему");
}

applyTheme(localStorage.getItem("theme") === "dark");     // восстановление при загрузке

replaceHandler(themeToggle, "click", () => {               // заменяет прежний обработчик
  const dark = !document.body.classList.contains("dark");
  applyTheme(dark);
  localStorage.setItem("theme", dark ? "dark" : "light");
});

// ===== Задание 04. Сохранение фильтров =====
function saveFilters() {
  localStorage.setItem("filters", JSON.stringify({ category, technology, sortBy }));
}

const savedFilters = readJSON("filters", {});

// используем только допустимые значения (кнопка категории или option существуют)
const categoryOk = Array.from(categoryButtons).some((button) => button.dataset.category === savedFilters.category);
const technologyOk = Array.from(techSelect.options).some((option) => option.value === savedFilters.technology);
const sortOk = Array.from(sortSelect.options).some((option) => option.value === savedFilters.sortBy);

if (categoryOk) category = savedFilters.category;
if (technologyOk) technology = savedFilters.technology;
if (sortOk) sortBy = savedFilters.sortBy;

// интерфейс совпадает с состоянием
for (const button of categoryButtons) {
  const active = button.dataset.category === category;
  button.classList.toggle("active", active);
  button.setAttribute("aria-pressed", String(active));
}
techSelect.value = technology;
sortSelect.value = sortBy;
// saveFilters() вызывается внутри updateProjects() (см. задание 08), то есть после любого изменения фильтра

// ===== Задание 05. Сохранение черновика =====
function updateMessageCounter() {
  messageCount.textContent = messageInput.value.length;
}

messageInput.value = (localStorage.getItem("draft") ?? "").slice(0, 500);
updateMessageCounter();

messageInput.addEventListener("input", () => {
  localStorage.setItem("draft", messageInput.value);       // сохраняем только текст сообщения
});

// ===== Задание 06. SessionStorage =====
const visits = Number(sessionStorage.getItem("visits") ?? 0) + 1;
sessionStorage.setItem("visits", String(visits));
console.log(visits);

const visitsCounter = document.createElement("p");
visitsCounter.id = "visits-counter";
visitsCounter.textContent = "Загрузок страницы в этой вкладке: " + visits;
document.querySelector(".footer").appendChild(visitsCounter);
// Отличие: SessionStorage живёт, пока открыта вкладка (переживает F5), а LocalStorage хранится дольше.

// ===== Задание 07. Добавление в избранное =====
const storedFavorites = readJSON("favorites", []);
let favorites = Array.isArray(storedFavorites) ? storedFavorites : [];   // храним только ID

function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter((item) => item !== id);
  } else {
    favorites.push(id);
  }
  localStorage.setItem("favorites", JSON.stringify(favorites));
  updateProjects();
}

// Добавляем сердечко в карточку: оборачиваем прежнюю createProjectCard()
const createCardBase = createProjectCard;
createProjectCard = function (project) {
  const card = createCardBase(project);
  const isFavorite = favorites.includes(project.id);

  const heart = document.createElement("button");
  heart.type = "button";
  heart.classList.add("heart-btn");
  heart.textContent = isFavorite ? "♥" : "♡";
  heart.setAttribute("aria-pressed", String(isFavorite));
  heart.setAttribute("aria-label", "Избранное");
  heart.addEventListener("click", () => toggleFavorite(project.id));

  card.appendChild(heart);
  return card;
};

// ===== Задание 08. Фильтрация избранного =====
let onlyFavorites = false;

function filterFavorites(items) {
  return onlyFavorites ? items.filter((project) => favorites.includes(project.id)) : items;
}

const favoritesBar = document.createElement("div");
favoritesBar.classList.add("favorites-bar");

const favoritesBtn = document.createElement("button");
favoritesBtn.type = "button";
favoritesBtn.id = "favorites-toggle";
favoritesBtn.classList.add("favorites-btn");
favoritesBtn.textContent = "♥ Избранное";
favoritesBtn.setAttribute("aria-pressed", "false");

const favoritesCount = document.createElement("span");
favoritesCount.id = "favorites-count";

favoritesBar.appendChild(favoritesBtn);
favoritesBar.appendChild(favoritesCount);
document.querySelector("#count").before(favoritesBar);

function updateFavoritesCount() {
  favoritesCount.textContent = "В избранном: " + favorites.length;
}

favoritesBtn.addEventListener("click", () => {
  onlyFavorites = !onlyFavorites;
  favoritesBtn.classList.toggle("active", onlyFavorites);
  favoritesBtn.setAttribute("aria-pressed", String(onlyFavorites));
  limit = 4;                                              // при смене режима лимит сбрасывается
  updateProjects();
});

// Единое обновление: поиск, категория, технология, избранное, сортировка, вывод, счётчики
updateProjects = function () {
  const bySearch = searchProjects(projects, query);
  const byCategory = filterProjects(bySearch, category);
  const byTechnology = filterByTechnology(byCategory, technology);
  const byFavorites = filterFavorites(byTechnology);       // фильтр до подсчёта и вывода
  const sorted = sortProjects(byFavorites, sortBy);
  renderProjects(sorted, limit);
  updateCounter(sorted.length);
  updateEmptyState(sorted);
  updateFavoritesCount();
  saveFilters();                                           // задание 04
};

// ===== Задание 09–10. Автоматический слайдер и управление таймером =====
const reviewsSlider = document.querySelector("#reviews .container");   // контейнер отзывов
let intervalId = null;

function startSlider() {
  if (intervalId !== null) return;                         // второй интервал не создаём
  intervalId = setInterval(nextSlide, 2000);
}

function stopSlider() {
  clearInterval(intervalId);
  intervalId = null;                                       // clearInterval не сбрасывает ID сам
}

reviewsSlider.addEventListener("mouseenter", stopSlider);
reviewsSlider.addEventListener("mouseleave", startSlider);
startSlider();

// ===== Задание 11. Debounce =====
function debounce(fn, delay = 300) {
  let timerId;
  return (...args) => {                                    // Rest: собираем аргументы
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), delay);        // Spread: передаём аргументы
  };
}

const delayedUpdate = debounce(updateProjects, 300);       // создаём один раз

replaceHandler(searchInput, "input", () => {               // заменяет прежний обработчик поиска
  query = searchInput.value;                               // состояние обновляем сразу
  limit = 4;
  delayedUpdate();                                         // рендер откладываем на 300 мс
});
// Кнопка «Очистить» (лаба №13) обновляет результаты сразу, без задержки.

// ===== Задание 12. Promise =====
function sendForm(success = true) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (success) resolve("Заявка принята!");
      else reject(new Error("Ошибка отправки"));
    }, 2000);
  });
}

sendForm(true).then(console.log).catch((err) => console.log(err.message))
  .finally(() => console.log("Завершено (успех)"));
sendForm(false).then(console.log).catch((err) => console.log(err.message))
  .finally(() => console.log("Завершено (ошибка)"));

// ===== Задание 14. Состояния интерфейса =====
// Блок статуса и id кнопки создаются здесь, поэтому HTML менять не нужно.
const formStatus = document.createElement("div");
formStatus.id = "form-status";
formStatus.setAttribute("role", "status");
formStatus.hidden = true;

const statusSpinner = document.createElement("span");
statusSpinner.classList.add("spinner");
statusSpinner.hidden = true;

const statusText = document.createElement("span");
statusText.id = "status-text";

formStatus.appendChild(statusSpinner);
formStatus.appendChild(statusText);

const oldFeedback = document.querySelector("#form-feedback");
if (oldFeedback) {
  oldFeedback.before(formStatus);
} else {
  contactForm.appendChild(formStatus);
}

const sendBtn = contactForm.querySelector('button[type="submit"]');
sendBtn.id = "send-btn";

function setState(type, message = "") {
  formStatus.classList.remove("loading", "success", "error");
  formStatus.classList.add(type);
  formStatus.hidden = false;
  statusSpinner.hidden = type !== "loading";               // спиннер только при Loading
  statusText.textContent = message;
  sendBtn.disabled = type === "loading";                   // кнопка заблокирована при Loading
}

// ===== Задание 13. Асинхронная обработка формы =====
let sending = false;

replaceHandler(contactForm, "submit", async (event) => {   // заменяет прежний submit
  event.preventDefault();
  if (sending) return;                                     // защита от повторной отправки

  // шесть проверок лабораторной №13, каждая вызывается отдельно
  const checks = [validateName(), validateEmail(), validatePhone(),
    validateService(), validateMessage(), validateAgreement()];
  if (!checks.every(Boolean)) {
    setState("error", "Исправьте ошибки в форме.");
    return;
  }

  const data = Object.fromEntries(new FormData(contactForm));   // данные собираем до блокировки
  console.log("Данные формы (локально, на сервер не уходят):", data);

  sending = true;
  setState("loading", "Отправляем...");

  try {
    // для проверки замените случайное условие на true или false
    const result = await sendForm(Math.random() > 0.3);
    contactForm.reset();
    resetFormState();                                      // очищаем ошибки и стили полей
    updateMessageCounter();
    localStorage.removeItem("draft");                      // при успехе черновик удаляем
    setState("success", result);
  } catch (err) {
    setState("error", err.message);                        // при ошибке данные и черновик остаются
  } finally {
    sending = false;
    sendBtn.disabled = false;
  }
});

// ===== Задание 15. Финальное объединение и GitHub =====
// Команды (терминал, папка проекта):
//   git status
//   git add .
//   git commit -m "Complete laboratory work 14"
//   git push

// Начальный вызов: восстановленные фильтры и избранное попадают в интерфейс
updateProjects();