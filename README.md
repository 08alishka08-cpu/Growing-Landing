# Growing Landing

Учебный лендинг-портфолио на HTML, CSS и Vanilla JavaScript (без библиотек и без собственного backend).

**Публичная ссылка:** https://ВАШ_ЛОГИН.github.io/growing-landing/

## Технологии

HTML5, CSS3 (Grid, Flexbox), JavaScript (ES Modules), Fetch API, LocalStorage и SessionStorage, JSONPlaceholder (учебный REST API), GitHub Pages.

## Функционал

- проекты, услуги и отзывы загружаются из локальных файлов `data/*.json` (`Promise.all`);
- состояния Loading, Error, Empty и Success, кнопка «Повторить»;
- портфолио: поиск, фильтры по категории и технологии, сортировка, «Показать ещё», избранное;
- Blog: публикации, авторы и комментарии из JSONPlaceholder (поиск, фильтр автора, «Показать ещё»);
- форма обратной связи с валидацией, маской телефона +996 и имитацией отправки (без сервера);
- светлая и тёмная темы, FAQ, слайдер отзывов, сохранение настроек в LocalStorage.

## Запуск

Сайт использует ES Modules и `fetch()`, поэтому открывать `index.html` двойным щелчком (file://) нельзя.

1. Откройте папку проекта в VS Code.
2. Установите расширение **Live Server**.
3. Нажмите правой кнопкой на `index.html` и выберите **Open with Live Server**.

## Структура проекта

```
growing-landing/
├── index.html
├── api-demo.html        (учебная страница: GET, POST, PUT, PATCH, DELETE)
├── css/style.css
├── data/                (projects.json, services.json, reviews.json)
├── img/projects/
├── js/
│   ├── main.js          (точка входа)
│   ├── api.js           (requestJSON, loadJSON)
│   ├── content.js       (загрузка локальных данных, состояния, Retry)
│   ├── projects.js, services.js, reviews.js, blog.js
│   ├── theme.js, faq.js, form.js, profile.js
│   ├── storage.js, utils.js
│   └── api-demo.js
├── README.md
└── .gitignore
```

## Скриншоты

Добавьте сюда скриншоты главной страницы, Blog и состояния ошибки с кнопкой «Повторить».
