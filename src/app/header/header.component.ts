import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  template: `
    <h1>{{ title }}</h1>
  `,
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  title = "My Notes"
}
