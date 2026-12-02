# Лабораторная работа № 11 (в СЭО № 32)

## Task Tracker и интерактивная диаграмма

Из каталога `projects/` один раз выполните `npm ci` под Node.js 24.

Настройте отдельную MongoDB через `lr11-dashboard/.env.example`. Скрипт подготовки добавляет пять учебных задач и допускает повторный запуск. Запуск из `projects/`:

```bash
npm run seed -w lr11-dashboard
npm run api -w lr11-dashboard
```

В другом терминале:

```bash
npm run build -w lr11-dashboard
npm run start -w lr11-dashboard -- --port 4233
```

http://127.0.0.1:4233/ — список, добавление и отметка задач. `/dashboard` — аналитика. `GET http://127.0.0.1:4232/api/analytics/summary` после заполнения чистой базы возвращает `{"completed":3,"pending":2}`. Наведите курсор на столбец. Для теста на отдельной временной базе выполните `npm test -w lr11-dashboard`. При нестандартном порте MongoDB задайте `MONGODB_URI` также в окружении тестового процесса. В production-предпросмотре клиенту нужен запущенный API.
