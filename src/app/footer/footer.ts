import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface social {
  label: string;
  icon: string;
  url: string;
}
interface info {
  icon: string;
  text: string;
}
interface section {
  title: string;
  links: Link[];
}

interface Link {
  label: string;
  path: string;
}

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {

  socialLinks: social[] = [
    { icon: 'fa-brands fa-linkedin-in', url: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: 'fa-brands fa-facebook-f', url: 'https://facebook.com', label: 'Facebook' }
  ];
  contactInfo: info[] = [
    { icon: 'fa-regular fa-envelope', text: 'info@afriktalentbridge.com' },
    { icon: 'fa-solid fa-phone', text: '+234 903 127 3434' },
    { icon: 'fa-solid fa-location-dot', text: 'Nigeria' }
  ];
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

    {
      title: 'Legal', links: [
        { label: 'Privacy Policy', path: '/privacy-policy' },
        { label: 'Terms of Service', path: '/terms-of-service' }
      ]
    }
  ];

  onSubscribe(input: HTMLInputElement) {
    if (!input.value) return;

    alert(`Thank you! ${input.value} has been subscribed.`);
    input.value = '';
  }

  currentYear: number = new Date().getFullYear();

}
