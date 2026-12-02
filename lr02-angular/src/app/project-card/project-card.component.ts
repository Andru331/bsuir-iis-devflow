import { Component, Input } from '@angular/core';
import { Project } from '../projects.service';

@Component({
  selector: 'app-project-card',
  standalone: false,
  templateUrl: './project-card.component.html',
  styleUrl: './project-card.component.css',
})
export class ProjectCardComponent {
  @Input({ required: true }) project!: Project;
  @Input() heading: 'h2' | 'h3' = 'h2';
}
