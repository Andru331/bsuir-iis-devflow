# ИИС · DEVFLOW и Task Tracker

Дневная форма обучения, вариант 1. Дисциплина «Интерфейсы информационных систем» включает **12 заданий СЭО** — №17, 19, 20, 21, 22, 23, 25, 28, 29, 30, 31 и 32.

Задание №17 по разработке дизайн-системы в Figma выполнено отдельно. В репозитории представлены **11 программных проектов** по остальным заданиям. Для каждого проекта выделен отдельный каталог.

В задании №19 реализована базовая версия портфолио DEVFLOW на React. В следующих заданиях до №31 включительно портфолио развивается на разных технологиях. Задание №32 посвящено трекеру задач Task Tracker.

## Быстрый запуск

Выполняйте команды в корне этого репозитория. Нужны Linux с Bash, setsid, Node.js 24.x и npm. Проверено на Node.js 24.22.1 и npm 11.19.1. В свежей копии без node_modules однократно выполните `npm ci`. Для браузерных тестов нужен Chromium подходящей ревизии Playwright. При отсутствии браузера выполните `./node_modules/.bin/playwright install chromium`.

Запустите `./start-lab.sh` и введите локальный номер 2–11 либо 19. Можно сразу передать номер, например `./start-lab.sh 7`. Запускайте по одной работе. Ctrl+C завершает дочерние процессы. Скрипт проверяет зависимости, поднимает нужные API и при отсутствии production-сборки создаёт её. После правок исходников повторите build вручную.

Для №7–11 при показе подключается локальная MongoDB на 127.0.0.1:27017. Нужен уже запущенный учебный экземпляр либо mongod в PATH или .local-data/mongodb/bin. Данные и бинарные файлы в Git не входят. Для №8–9 автоматические проверки используют подмену HTTP-ответа и могут выполняться без базы. Скрипт рассчитан на порты и настройки из .env.example.

## Ручной запуск

Для №7–11 в отдельном терминале при свободном порте запустите MongoDB. При установленном системном сервере вместо локального пути используйте команду mongod.

~~~bash
mkdir -p .local-data/mongo
.local-data/mongodb/bin/mongod --dbpath "$PWD/.local-data/mongo" --bind_ip 127.0.0.1 --port 27017
~~~

Для №7, 8 и 9 подготовьте конфигурацию API командой `test -e lr07-api/.env || cp lr07-api/.env.example lr07-api/.env`. В №7 dotenv загружает MONGODB_URI из этого файла. Режим разработки с nodemon запускается командой `npm run dev -w lr07-api`. Для живой отправки форм №8 и №9 оставьте API №7 запущенным в другом терминале. №10 запускает собственный API. Для №11 терминалы A и Б работают одновременно, сначала A. Подробные проверки указаны в README каждой папки.

| ЛР | СЭО | Проект | Запуск из корня репозитория | Страница |
|---|---|---|---|---|
| – | 19 | [React, JSX и useState](basis/README.md) | `npm run dev -w basis -- --port 4119` | [4119/contact](http://127.0.0.1:4119/contact) |
| 2 | 20 | [Angular, сервисы и DI](lr02-angular/README.md) | `npm run dev -w lr02-angular -- --port 4120` | [4120/projects](http://127.0.0.1:4120/projects) |
| 3 | 21 | [Vue, компоненты и фильтр](lr03-vue/README.md) | `npm run dev -w lr03-vue -- --port 4121` | [4121/projects](http://127.0.0.1:4121/projects) |
| 4 | 22 | [Redux Toolkit](lr04-redux/README.md) | `npm run dev -w lr04-redux -- --port 4122` | [4122/contact](http://127.0.0.1:4122/contact) |
| 5 | 23 | [React Bootstrap](lr05-bootstrap/README.md) | `npm run dev -w lr05-bootstrap -- --port 4123` | [4123/projects](http://127.0.0.1:4123/projects) |
| 6 | 25 | [Next.js, SSR и SSG](lr06-next/README.md) | `npm run build -w lr06-next && npm run start -w lr06-next -- -p 4125` | [4125/](http://127.0.0.1:4125/) |
| 7 | 28 | [REST API и MongoDB](lr07-api/README.md) | `npm run start -w lr07-api` | [4128/api/projects](http://127.0.0.1:4128/api/projects) |
| 8 | 29 | [Jest и Playwright](lr08-tests/README.md) | `npm run build -w lr08-tests && npm run start -w lr08-tests -- -p 4129` | [4129/contact](http://127.0.0.1:4129/contact) |
| 9 | 30 | [Веб-доступность](lr09-a11y/README.md) | `npm run build -w lr09-a11y && npm run start -w lr09-a11y -- -p 4130` | [4130/contact](http://127.0.0.1:4130/contact) |
| 10 | 31 | [Очистка данных и CSP](lr10-security/README.md) | `npm run build -w lr10-security && npm run start -w lr10-security` | [4131/contact](http://127.0.0.1:4131/contact) |
| 11 | 32 | [Task Tracker и Plotly](lr11-dashboard/README.md) | `A: npm run seed -w lr11-dashboard && npm run api -w lr11-dashboard`<br>`Б: npm run build -w lr11-dashboard && npm run start -w lr11-dashboard -- --port 4233` | [4233/dashboard](http://127.0.0.1:4233/dashboard) |
