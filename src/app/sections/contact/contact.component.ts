import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  linkedinUrl = 'https://www.linkedin.com/in/fernandosfranca/';
  githubUrl = 'https://github.com/ferdotexe';
  email = 'fernandosilva348@gmail.com';
}