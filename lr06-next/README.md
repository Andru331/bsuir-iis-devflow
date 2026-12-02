# Лабораторная работа № 6 (в СЭО № 25)

## SSR и SSG в Next.js Pages Router

Из каталога `projects/` один раз выполните `npm ci` под Node.js 24.

```bash
npm run build -w lr06-next
npm run start -w lr06-next -- -p 4125
```

http://127.0.0.1:4125/ · `/about`, `/projects`, `/contact`. При сборке `ƒ /` соответствует SSR, `● /about` — SSG. Статус на главной задаёт `OPEN_TO_WORK`. Значение `false` показывает «Сейчас занят». При необходимости скопируйте `.env.example` в `.env` внутри `lr06-next`. Откройте `view-source:http://127.0.0.1:4125/` и `view-source:http://127.0.0.1:4125/about`. Время обновляется в HTML главной. Время в HTML страницы About сохраняется до новой сборки.
