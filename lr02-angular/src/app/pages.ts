import { Component } from '@angular/core';

@Component({
  standalone: false,
  template: `
    <section class="hero">
      <span class="availability">Открыт к проектам</span>
      <h1>Веб-разработка для вашего проекта</h1>
      <p>Проектирую и реализую интерфейсы для сайтов, рабочих сервисов и дашбордов.</p>
      <a routerLink="/projects" class="action">Смотреть проекты</a>
    </section>
    <section aria-labelledby="selected">
      <div class="section-head"><h2 id="selected">Избранные проекты</h2></div>
      <app-project-list heading="h3" />
    </section>`,
})
export class HomeComponent {}

@Component({
  standalone: false,
  template: `
    <section class="page-section">
      <div class="section-head"><div><h1 class="page-title">Проекты</h1><p>Три демонстрационных кейса DEVFLOW.</p></div></div>
      <app-project-list />
    </section>`,
})
export class ProjectsComponent {}

@Component({
  standalone: false,
  template: `<section class="page-section"><h1 class="page-title">Обо мне</h1>
    <p>Разрабатываю интерфейсы для веб-сервисов и сайтов. От прототипа до запуска учитываю сценарий пользователя, доступность и работу на мобильных экранах.</p>
  </section>`,
})
export class AboutComponent {}

@Component({
  standalone: false,
  template: `<section class="page-section"><h1 class="page-title">Контакты</h1>
    <p>Расскажите, какой интерфейс вы хотите разработать.</p>
    <form class="contact-panel" (ngSubmit)="submitted = true" #contact="ngForm">
      <div class="field"><label for="name">Имя</label><input id="name" name="name" ngModel required></div>
      <div class="field"><label for="email">Email</label><input id="email" name="email" type="email" ngModel email required></div>
      <div class="field"><label for="message">Сообщение</label><textarea id="message" name="message" ngModel required></textarea></div>
      <button class="action" [disabled]="!contact.valid" type="submit">Отправить</button>
      <div role="status"><p *ngIf="submitted" class="message-status">Сообщение принято в демонстрационной форме.</p></div>
    </form>
  </section>`,
})
export class ContactComponent {
  submitted = false;
}
