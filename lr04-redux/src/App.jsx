import { About, Home, Layout, Projects } from './components/Portfolio';
import { Contact } from './components/Contact';

export function App() {
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  const pages = {
    '/': <Home />,
    '/projects': <Projects />,
    '/about': <About />,
    '/contact': <Contact />,
  };
  return <Layout path={path}>{pages[path] ?? <h1>Страница не найдена</h1>}</Layout>;
}
