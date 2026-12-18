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