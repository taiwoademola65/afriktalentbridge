import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
interface service {
  icon: string
  describe: string
  title: string
  link: string
}

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  services: service[] = [
    {
      icon: 'fa-solid fa-chart-line',
      title: 'Digital Fundraising Campaigns',
      describe: 'Strategic campaigns to maximize donor engagement and increase fundraising performance across digital channels.',
      link: ''
    },
    {
      icon: 'fa-solid fa-magnifying-glass',
      title: 'Search Engine Optimization',
      describe: 'Improve your organic visibility and reach more potential donors through targeted SEO strategies.',
      link: ''
    },
    {
      icon: 'fa-solid fa-share-nodes',
      title: 'Social Media Management',
      describe: 'Build and engage your community with compelling content and strategic social media presence.',
      link: ''
    },

    {
      icon: 'fa-solid fa-globe',
      title: 'Website Development',
      describe: 'Modern, responsive websites optimized for conversions and donor engagement.',
      link: ''
    },
    {
      icon: 'fa-solid fa-ribbon',
      title: 'Google Grants Management',
      describe: 'Maximize your $10,000 monthly Google Ad Grant to drive qualified traffic and donations.',
      link: ''
    },
    {
      icon: 'fa-solid fa-envelope',
      title: 'Email Marketing & Donor Retention',
      describe: 'Nurture donor relationships and improve retention with personalized email campaigns.',
      link: ''
    },
  ]

}
