import { Component, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { ProjectCardComponent } from './project-card/project-card.component';
import { ProjectListComponent } from './project-list/project-list.component';
import { AboutComponent, ContactComponent, HomeComponent, ProjectsComponent } from './pages';

@Component({
  selector: 'app-root',
  standalone: false,
  template: `
    <a class="skip-link action" href="#main-content" (click)="$event.preventDefault(); content.focus()">К основному содержимому</a>
    <app-header />
    <main #content id="main-content" tabindex="-1" class="shell"><router-outlet /></main>
    <footer class="site-footer"><div class="shell">DEVFLOW · учебное портфолио</div></footer>`,
})
export class AppComponent {}

@NgModule({
  declarations: [
    AppComponent, HeaderComponent, ProjectCardComponent, ProjectListComponent,
    HomeComponent, ProjectsComponent, AboutComponent, ContactComponent,
  ],
  imports: [BrowserModule, FormsModule, RouterModule.forRoot([
    { path: '', component: HomeComponent },
    { path: 'projects', component: ProjectsComponent },
    { path: 'about', component: AboutComponent },
    { path: 'contact', component: ContactComponent },
    { path: '**', redirectTo: '' },
  ])],
  bootstrap: [AppComponent],
})
export class AppModule {}
