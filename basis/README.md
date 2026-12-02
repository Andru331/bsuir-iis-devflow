# React/Vite · техническая основа СЭО № 19

Из `projects/` под Node.js 24:

```bash
npm ci
npm run build -w basis
npm run dev -w basis -- --port 4119
```

Портфолио открывается по http://127.0.0.1:4119. На `/contact` поле Email хранит значение через `useState`. Кнопка через `onClick` выводит его в консоль. `ProjectCard` принимает `title`, `description`, `imageUrl`, `category` и `alt` через props. Остальные страницы — `/projects` и `/about`.
