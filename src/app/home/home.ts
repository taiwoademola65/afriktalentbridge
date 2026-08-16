import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { Navbar } from '../navbar/navbar';
import { Footer } from '../footer/footer';
import { CallAction } from '../call-action/call-action';
interface service {
  icon: string
  describe: string
  title: string
  link: string
}

interface item {
  title: string;
  description: string;
}

interface stat {
  colorClass: string;
  value: string;
  label: string;
}

interface feature {
  title: string;
  description: string;
  icon: string;
}


@Component({
  selector: 'app-home',
  imports: [RouterLink, Navbar, Footer, CallAction],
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


  features: item[] = [
    { title: '50-70% Lower Costs', description: 'Significant savings compared to US-based agencies without compromising on quality or results.' },

    { title: 'Nonprofit Specialization', description: ' Deep expertise in nonprofit marketing, fundraising, and donor engagement strategies.' },

    { title: "Passion for Africa's Development", description: "We're driven by a genuine commitment to empowering organizations making a difference in Africa." },

    { title: "Remote Global Team", description: "Scalable service delivery through our distributed team of skilled African digital professionals." },
  ]

  stats: stat[] = [
    { value: '60%', label: 'of NGOs report limited internal capacity in digital marketing', colorClass: 'text-[#034b32]' },

    { value: '<30%', label: 'effectively use data-driven marketing strategies', colorClass: 'text-[#d97706]' },

    { value: '$10K', label: 'monthly Google Ads grant often underutilized', colorClass: 'text-[#034b32]' },
  ]

  ctaFeatures: feature[] = [
    { title: 'Quick Turnaround', description: 'Fast response times and efficient project delivery to meet your timeline', icon: 'fa-regular fa-calendar-days' },

    { title: 'Dedicated Support', description: 'Personal account management and responsive customer service.', icon: 'fa-solid fa-phone' },
  ]

 
}
