# Лабораторная работа № 5 (в СЭО № 23)

## Компоненты и адаптивная сетка React Bootstrap

Из каталога `projects/` один раз выполните `npm ci` под Node.js 24.

```bash
npm run dev -w lr05-bootstrap -- --port 4123
npm run build -w lr05-bootstrap
```

Откройте http://127.0.0.1:4123/projects. Для проверки используйте ширину 1440, 820 и 390 px. Сетка использует `Row xs={1} md={2} lg={3}`, пороги — 768 и 992 px. На `/contact` форма использует React Bootstrap и прежний Redux slice. Доступны `/` и `/about`.
