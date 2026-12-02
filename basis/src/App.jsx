import { About, Home, Layout, Projects } from './components/Portfolio';
import { InputField } from './components/InputField/InputField';

export function App() {
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  const pages = {
    '/': <Home />,
    '/projects': <Projects />,
    '/about': <About />,
    '/contact': <section className="page-section"><h1 className="page-title">Контакты</h1>
      <p>Введите email для демонстрации локального состояния.</p><InputField /></section>,
  };
  return <Layout path={path}>{pages[path] ?? <h1>Страница не найдена</h1>}</Layout>;
}
