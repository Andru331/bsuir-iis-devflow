import { Injectable } from '@angular/core';
import data from '../projects.json';

export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  alt: string;
}

@Injectable({ providedIn: 'root' })
export class ProjectsService {
  getProjects(): readonly Project[] {
    return data;
  }
}
