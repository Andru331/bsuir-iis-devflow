import projects from '../projects.json';
import { ProjectCard } from './ProjectCard/ProjectCard';

export const links = [['/', 'Home'], ['/projects', 'Projects'], ['/about', 'About'], ['/contact', 'Contact']];

export function Header({ path, Link = 'a' }) {
  return <header className="site-header"><div className="shell header-inner">
    <Link className="brand" href="/">DEVFLOW</Link>
    <nav className="nav-links" aria-label="Основная навигация">
      {links.map(([href, label]) => <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}>{label}</Link>)}
    </nav>
  </div></header>;
}

export function Layout({ path, Link, children }) {
  return <>
    <Header path={path} Link={Link} />
    <main className="shell">{children}</main>
    <footer className="site-footer"><div className="shell">DEVFLOW · учебное портфолио</div></footer>
  </>;
}

export function ProjectGrid({ heading = 'h2' }) {
  return <div className="project-grid">
    {projects.map(({ id, ...project }) => <ProjectCard key={id} {...project} heading={heading} />)}
  </div>;
}

export function Home({ Link = 'a', available = true, renderedAt }) {
  return <>
    <section className="hero">
      <span className="availability">{available ? 'Открыт к проектам' : 'Сейчас занят'}</span>
      <h1>Веб-разработка для вашего проекта</h1>
      <p>Проектирую и реализую интерфейсы для сайтов, рабочих сервисов и дашбордов.</p>
      <Link className="action" href="/projects">Смотреть проекты</Link>
      {renderedAt && <time className="render-stamp" dateTime={renderedAt}>Ответ сервера: {renderedAt}</time>}
    </section>
    <section aria-labelledby="selected">
      <div className="section-head"><h2 id="selected">Избранные проекты</h2></div>
      <ProjectGrid heading="h3" />
    </section>
  </>;
}

export function Projects() {
  return <section className="page-section">
    <div className="section-head"><div><h1 className="page-title">Проекты</h1>
      <p>Три демонстрационных кейса DEVFLOW.</p>
    </div></div>
    <ProjectGrid />
  </section>;
}

export function About({ builtAt, profile = 'Разрабатываю интерфейсы для веб-сервисов и сайтов.' }) {
  return <section className="page-section">
    <h1 className="page-title">Обо мне</h1>
    <p>{profile} От прототипа до запуска учитываю сценарий пользователя, доступность и работу на мобильных экранах.</p>
    {builtAt && <p>Страница собрана <time dateTime={builtAt}>{builtAt}</time>.</p>}
  </section>;
}
