import { Component } from '@angular/core';
import { ProjectCard } from './project-card/project-card.component';

interface Project {
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  demoUrl?: string;
  image?: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [ProjectCard],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      title: 'Nome do Projeto',
      description: 'Breve resumo do que o projeto faz e qual problema resolve.',
      technologies: ['Angular', 'TypeScript', 'Tailwind'],
      githubUrl: 'https://github.com/seu-usuario/repositorio',
      demoUrl: 'https://link-do-projeto.com',
      image: 'images/projetos/projeto1.png'
    },
    // adicione os outros projetos aqui
  ];
}