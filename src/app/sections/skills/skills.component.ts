import { Component } from '@angular/core';

interface Skill {
  name: string;
  icon: string;
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent {
  skills: Skill[] = [
  { name: 'Java', icon: 'images/icons/java_logo_icon.png' },
  { name: 'Spring Boot', icon: 'images/icons/boot_spring_logo_icon.png' },
  { name: 'Angular', icon: 'images/icons/angular_logo_icon.png' },
  { name: 'TypeScript', icon: 'images/icons/typescript_logo_icon.png' },
  { name: 'MySQL', icon: 'images/icons/mysql_logo_icon.png' },
  { name: 'Docker', icon: 'images/icons/docker_icon.png' },
  { name: 'Tailwind CSS', icon: 'images/icons/tailwind_icon.png' },
  { name: 'AWS', icon: 'images/icons/aws_icon.png' },
];
}