# Интерфейсы информационных систем · БГУИР

Дневная форма, вариант 1. Работы № 2–10 развивают учебное портфолио фриланс-разработчика DEVFLOW. Работа № 11 посвящена Task Tracker. Компоненты, структура страниц и идея DEVFLOW опираются на отчёт ЛР № 1. Оформление и три локальных SVG-превью демонстрационных проектов разработаны для этой подборки. Имена проектов и данные форм вымышлены.

Требуются Node.js 24 и npm. Контрольные версии указаны в [журнале среды](../evidence/environment.txt). Запустите `npm ci` из этого каталога. Один `package-lock.json` фиксирует версии зависимостей всех npm workspaces. Для работ с MongoDB нужен локальный экземпляр MongoDB и выделенные базы с именами из `.env.example`. Систему управления базами можно запустить на 127.0.0.1 с каталогом данных для лабораторных.

### Локальная среда

Если в NVM выбран другой Node.js, используйте `nvm install 24` при отсутствии этой версии, затем `nvm use 24`. Работы № 7 и № 10 используют отдельные базы DEVFLOW. Работа № 11 использует отдельную базу Task Tracker. Если `mongod` уже доступен в PATH, для выделенного экземпляра из каталога `projects/` можно выполнить:

```bash
mkdir -p .local-data/mongo
mongod --dbpath "$PWD/.local-data/mongo" --bind_ip 127.0.0.1 --port 27017
```

Команда выполняется в отдельном терминале. Если на порту 27017 уже запущена MongoDB, используйте её с выделенными именами баз или выберите свободный порт и укажите его в `MONGODB_URI`. На Linux Mint для контрольного прогона использован распакованный бинарный файл MongoDB 8.0.17 для Ubuntu 24.04 x86-64 с официальной [страницы загрузки MongoDB](https://www.mongodb.com/try/download/community).

### Комплект работ

Код технической основы СЭО № 19 находится в [basis](basis/README.md). Локальный Git-репозиторий расположен в каталоге `projects/`. Адрес удалённого репозитория заполняется после публикации.

| Локальная работа и СЭО | Проект | Отчёт | Демонстрация |
|---|---|---|---|
| № 2 · СЭО № 20 | [Модули, компоненты и сервисы Angular](lr02-angular/README.md) | [DOCX](../LR02_SEO20_Study.docx) · [PDF](../LR02_SEO20_Study.pdf) | Открыть / и /projects, сравнить список из трёх проектов. |
| № 3 · СЭО № 21 | [Компоненты и фильтрация во Vue](lr03-vue/README.md) | [DOCX](../LR03_SEO21_Study.docx) · [PDF](../LR03_SEO21_Study.pdf) | На /projects ввести lEdGeR и запрос без совпадений, затем очистить поле. |
| № 4 · СЭО № 22 | [Управление состоянием в Redux Toolkit](lr04-redux/README.md) | [DOCX](../LR04_SEO22_Study.docx) · [PDF](../LR04_SEO22_Study.pdf) | На /contact проверить отправку с имитацией ошибки и повторить с выключенным переключателем. |
| № 5 · СЭО № 23 | [Компоненты и адаптивная сетка React Bootstrap](lr05-bootstrap/README.md) | [DOCX](../LR05_SEO23_Study.docx) · [PDF](../LR05_SEO23_Study.pdf) | На /projects проверить 3/2/1 колонки, на /contact проверить отправку. |
| № 6 · СЭО № 25 | [SSR и SSG в Next.js Pages Router](lr06-next/README.md) | [DOCX](../LR06_SEO25_Study.docx) · [PDF](../LR06_SEO25_Study.pdf) | Сравнить время в HTML двух ответов / и двух ответов /about после production-сборки. |
| № 7 · СЭО № 28 | [REST API на Express и MongoDB](lr07-api/README.md) | [DOCX](../LR07_SEO28_Study.docx) · [PDF](../LR07_SEO28_Study.pdf) | Выполнить npm test -w lr07-api при запущенном сервере с тестовой БД. |
| № 8 · СЭО № 29 | [Unit- и E2E-тестирование DEVFLOW](lr08-tests/README.md) | [DOCX](../LR08_SEO29_Study.docx) · [PDF](../LR08_SEO29_Study.pdf) | Запустить Jest и Playwright, открыть HTML-отчёт Playwright. |
| № 9 · СЭО № 30 | [Аудит и исправление веб-доступности](lr09-a11y/README.md) | [DOCX](../LR09_SEO30_Study.docx) · [PDF](../LR09_SEO30_Study.pdf) | Сопоставить результаты axe-core и пройти Home → Contact клавиатурой. |
| № 10 · СЭО № 31 | [Валидация, очистка и HTTP-заголовки](lr10-security/README.md) | [DOCX](../LR10_SEO31_Study.docx) · [PDF](../LR10_SEO31_Study.pdf) | Отправить текст с безвредными HTML-тегами и посмотреть ответ Express. |
| № 11 · СЭО № 32 | [Task Tracker и интерактивная диаграмма](lr11-dashboard/README.md) | [DOCX](../LR11_SEO32_Study.docx) · [PDF](../LR11_SEO32_Study.pdf) | Загрузить демоданные и на /dashboard навести курсор на столбец. |

Логи, JSON и снимки реальных прогонов находятся в [evidence/](../evidence/).
