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

interface info {
  icon: string;
  text: string;
}

interface social {
  label: string;
  icon: string;
  url: string;
}

interface Link {
  label: string;
  path: string;
}

interface section {
  title: string;
  links: Link[];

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
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Contact', path: '/contact' }
  ]

  contactInfo: info[] = [
    { icon: 'fa-regular fa-envelope', text: 'info@afriktalentbridge.com' },
    { icon: 'fa-solid fa-phone', text: '+234 903 127 3434' },
    { icon: 'fa-solid fa-location-dot', text: 'Nigeria' }
  ]

  socialLinks: social[] = [
    { icon: 'fa-brands fa-linkedin-in', url: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: 'fa-brands fa-facebook-f', url: 'https://facebook.com', label: 'Facebook' }
  ]

  navSections: section[] = [
    {
      title: 'Services', links: [
        { label: 'Digital Fundraising', path: '/services/fundraising' },
        { label: 'SEO Services', path: '/services/seo' },
        { label: 'Social Media Management', path: '/services/social-media' },
        { label: 'Website Development', path: '/services/web-development' },
        { label: 'Google Grants Management', path: '/services/google-grants' },
        { label: 'Email Marketing', path: '/services/email-marketing' },
      ]
    },

    {
      title: 'Company', links: [
        { label: 'About Us', path: '/about' },
        { label: 'Our Team', path: '/team' },
        { label: 'Blog', path: '/blog' },
        { label: 'Contact', path: '/contact' }
      ]
    },

    {title: 'Legal', links:[
      { label: 'Privacy Policy', path: '/privacy-policy' },
        { label: 'Terms of Service', path: '/terms-of-service' }
    ]}
  ];

  onSubscribe(input: HTMLInputElement) {
  if (!input.value) return;

  alert(`Thank you! ${input.value} has been subscribed.`);
  input.value = '';
}

currentYear: number = new Date().getFullYear();
}
