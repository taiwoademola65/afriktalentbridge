import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';


interface NavItem {
  label: string;
  path: string

}

interface service {
  icon: string
  describe: string
  title: string
  link: string
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})


export class App {
  protected readonly title = signal('afriktalentbridge');

  navItems: NavItem[] = [
    { label: 'Home', path: '/home' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Contact', path: '/contact' }
  ]


  
}
