import { Component, Input, OnInit } from '@angular/core';
import { Project, ProjectsService } from '../projects.service';

@Component({
  selector: 'app-project-list',
  standalone: false,
  templateUrl: './project-list.component.html',
  styleUrl: './project-list.component.css',
})
export class ProjectListComponent implements OnInit {
  @Input() heading: 'h2' | 'h3' = 'h2';
  projects: readonly Project[] = [];

  constructor(private readonly projectsService: ProjectsService) {}

  ngOnInit(): void {
    this.projects = this.projectsService.getProjects();
  }

  trackById(_index: number, project: Project): string {
    return project.id;
  }
}
