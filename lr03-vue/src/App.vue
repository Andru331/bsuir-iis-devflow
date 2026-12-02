<script>
import ProjectList from './components/ProjectList.vue';
import records from './projects.json';
import signal from './assets/signal.svg';
import ledger from './assets/ledger.svg';
import shift from './assets/shift.svg';

const images = { signal, ledger, shift };

export default {
  components: { ProjectList },
  data() {
    return {
      path: window.location.pathname.replace(/\/$/, '') || '/',
      links: [['/', 'Home'], ['/projects', 'Projects'], ['/about', 'About'], ['/contact', 'Contact']],
      projects: records.map((project) => ({ ...project, imageUrl: images[project.id] })),
      contactSent: false,
    };
  },
};
</script>

<template>
  <a class="skip-link action" href="#main-content">К основному содержимому</a>
  <header class="site-header"><div class="shell header-inner">
    <a class="brand" href="/">DEVFLOW</a>
    <nav class="nav-links" aria-label="Основная навигация">
      <a v-for="[href, title] in links" :key="href" :href="href" :aria-current="path === href ? 'page' : undefined">{{ title }}</a>
    </nav>
  </div></header>
  <main id="main-content" class="shell" tabindex="-1">
    <template v-if="path === '/'">
      <section class="hero">
        <span class="availability">Открыт к проектам</span>
        <h1>Веб-разработка для вашего проекта</h1>
        <p>Проектирую и реализую интерфейсы для сайтов, рабочих сервисов и дашбордов.</p>
        <a class="action" href="/projects">Смотреть проекты</a>
      </section>
      <ProjectList :projects="projects" featured />
    </template>
    <ProjectList v-else-if="path === '/projects'" :projects="projects" />
    <section v-else-if="path === '/about'" class="page-section">
      <h1 class="page-title">Обо мне</h1>
      <p>Разрабатываю интерфейсы для веб-сервисов и сайтов. От прототипа до запуска учитываю сценарий пользователя, доступность и работу на мобильных экранах.</p>
    </section>
    <section v-else-if="path === '/contact'" class="page-section">
      <h1 class="page-title">Контакты</h1><p>Расскажите, какой интерфейс вы хотите разработать.</p>
      <form class="contact-panel" @submit.prevent="contactSent = true">
        <div class="field"><label for="name">Имя</label><input id="name" name="name" required></div>
        <div class="field"><label for="email">Email</label><input id="email" name="email" type="email" required></div>
        <div class="field"><label for="message">Сообщение</label><textarea id="message" name="message" required></textarea></div>
        <button class="action" type="submit">Отправить</button>
        <div role="status"><p v-if="contactSent" class="message-status">Сообщение принято в демонстрационной форме.</p></div>
      </form>
    </section>
    <h1 v-else>Страница не найдена</h1>
  </main>
  <footer class="site-footer"><div class="shell">DEVFLOW · учебное портфолио</div></footer>
</template>
