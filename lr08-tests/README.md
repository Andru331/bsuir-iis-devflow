# Лабораторная работа № 8 (в СЭО № 29)

## Unit- и E2E-тестирование DEVFLOW

Из каталога `projects/` один раз выполните `npm ci` под Node.js 24.

```bash
npm run build -w lr08-tests
npm run test:unit -w lr08-tests
npm exec -w lr08-tests -- playwright install chromium
npm run test:e2e -w lr08-tests
npm exec -w lr08-tests -- playwright show-report
```

Команда установки Chromium нужна только при отсутствии браузера нужной версии в кеше Playwright. Jest запускается с jsdom. Playwright сам запускает production-сервер Next.js на порту 4129, перехватывает POST `/api/contact`, проверяет поля запроса и подтверждение в интерфейсе. Сервер Express и MongoDB этому тесту не нужны. При обычном запуске сайта подключите API из `lr07-api/`, оставьте порт 4128 или укажите до сборки `DEVFLOW_API_URL` через `lr08-tests/.env`, затем выполните `npm run start -w lr08-tests -- -p 4129`. Доступны `/`, `/projects`, `/about`, `/contact`.
