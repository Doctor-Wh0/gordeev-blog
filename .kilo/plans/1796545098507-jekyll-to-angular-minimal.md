# Перенос Jekyll → Angular (минимальная страница)

## Цель
Поднять Angular-приложение в папке `angular/` как **каркас**: навбар + пустой home + роуты-заглушки, с переработанными под Angular стилями. Это первый шаг полной миграции блога.

## Принятые решения
- **Локация:** новая папка `angular/` в этом же репо. Jekyll остаётся рядом для справки во время миграции.
- **Подход:** latest Angular, **standalone-компоненты + сигналы**, ленивые роуты, esbuild-билдер, строгий TypeScript. Без SSR.
- **Стили:** перенести и **переработать** под Angular (не копировать `assets/` как есть).
- **Первая страница:** каркас — навбар + пустой home + заглушки Проекты / Мысли / Общение.

## Соответствие Jekyll → Angular
| Jekyll | Angular |
|---|---|
| `_layouts/default.html` | `AppComponent` (оболочка: navbar + router-outlet) |
| `_includes/navbar.html` + `navbar.js` | `NavbarComponent` (routerLink + бургер на сигналах) |
| `index.html` (section1) | `HomeComponent` (пустая заглушка) |
| `projects.html` / `thoughts.html` / `chat.html` | `ProjectsComponent` / `ThoughtsComponent` / `ChatComponent` (заглушки) |
| `_includes/head.html` (шрифты, css) | глобальный `styles.css` + `<head>` в `index.html` |
| `baseurl: "gordeev-blog"` | `baseHref` (см. задача 7) |

## Структура приложения
- `src/app/app.component.ts` — оболочка: `<navbar></navbar>` + `<router-outlet/>`
- `src/app/components/navbar/navbar.component.ts`
- `src/app/pages/home/home.component.ts`
- `src/app/pages/projects|thoughts|chat/*.component.ts`
- `src/app/app.routes.ts` — маршруты

## Задачи (по порядку)
1. **Инициализация.** В корне репо: `ng new angular --style=css --routing --ssr=false --skip-git --defaults` (нужен Node 20+). Проверить, что `ng serve` поднимает приложение.
2. **Роуты.** Создать `app.routes.ts`:
   - `''` → `HomeComponent`
   - `projects` → `ProjectsComponent`
   - `thoughts` → `ThoughtsComponent`
   - `chat` → `ChatComponent`
   - (опционально) `**` → `NotFoundComponent`
   Feature-компоненты подгружать лениво (`loadComponent`).
3. **Компоненты.** Создать standalone-компоненты: `AppComponent` (оболочка), `NavbarComponent`, `HomeComponent`, и три заглушки. Убрать стартовый `AppComponent`-контент из CLI.
4. **Навбар.** Перенести разметку из `_includes/navbar.html`:
   - Логотип «Блог» + 4 ссылки через `routerLink` (Домашняя `/`, Проекты `/projects`, Мысли `/thoughts`, Общение `/chat`).
   - Бургер: портировать логику `navbar.js` в `NavbarComponent` через `signal` `menuOpen` + биндинги `[class.nav-active]` на списке и `[class.toggle]` на бургере; сохранить fade-анимацию ссылок (пер-индексная задержка через `@for`).
5. **Глобальные стили.** В `src/styles.css` перенести из `mystyle.css` только то, что нужно каркасу: базовые правила + стили `nav`, `.nav-links`, `.burger`, типографика. Секции `.header` / `.flex-grid` / `#expertise` — не трогаем, переедут в стили компонентов вместе с контентом.
6. **Шрифты.** Подключить Google Fonts (Baloo Thambi 2 / Poppins) через `@import` в `styles.css` (или `<link>` в `index.html`). Font Awesome **не подключаем** — в навбаре иконок нет, он нужен только для promo (следующая итерация).
7. **baseHref.** Для локальной разработки `/`. При деплое на подкаталог выставить `--base-href=gordeev-blog/` (аналог Jekyll `baseurl`) и проверить, что пути к ассетам корректны.

## Вне рамок (следующие итерации)
- Перенос `promo` / `interests` / `expertise` в `HomeComponent` (там же — Font Awesome / иконки соцсетей и выбор их набора).
- Посты из `_posts/`: список + страница поста, markdown-рендеринг.
- Страницы `about` и `404`.
- Деплой / хостинг.

## Валидация
- `ng serve` → http://localhost:4200.
- Ручная проверка:
  - 4 ссылки навбара ведут на свои роуты, URL меняется, заглушки рендерятся.
  - Бургер раскрывает/скрывает меню; на десктопе меню видно как в текущем сайте.
  - Типографика и стили навбара совпадают с текущим Jekyll-сайтом.
- `ng build` завершается без ошибок.

## Открытые вопросы / риски
- **Базовый URL при деплое** (подкаталог `gordeev-blog`) — финализируется на этапе деплоя; пока `/`.
- **Иконки:** какой набор использовать при переносе promo (npm-пакет Font Awesome vs замена на другой) — решить в следующей итерации.
