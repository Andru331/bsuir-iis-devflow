import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  readonly links = [
    { path: '/', text: 'Home' }, { path: '/projects', text: 'Projects' },
    { path: '/about', text: 'About' }, { path: '/contact', text: 'Contact' },
  ];
}
