import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { Navbar } from '../navbar/navbar';
import { Footer } from '../footer/footer';
import { CallAction } from '../call-action/call-action';

interface ServicesInterface {
  icon: string;
  title: string;
  description: string;
  ctaLink: string;
  offers: string[];
}

@Component({
  selector: 'app-services',
  imports: [RouterLink, Navbar, CallAction, Footer],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {
  consultationLink = '/contact'

  services: ServicesInterface[] = [
    {
      icon: 'fa-solid fa-arrow-trend-up',
      title: 'Digital Fundraising Campaigns',
      description: 'Strategic digital campaigns designed to maximize donor engagement and increase fundraising performance.',
      ctaLink: '/contact',
      offers: [
        'Multi-channel fundraising strategy development',
        'Donor journey optimization',
        'Campaign landing page creation',
        'A/B testing and optimization',
        'Performance analytics and reporting',
        'Peer-to-peer fundraising setup',
      ]
    },
    {
      icon: 'fa-solid fa-search',
      title: 'Search Engine Optimization',
      description: 'Improve your organic visibility and reach more potential donors through targeted SEO strategies tailored for nonprofits.',
      ctaLink: '/contact',
      offers: [
        'Comprehensive SEO audit',
        'Keyword research and strategy',
        'On-page optimization',
        'Technical SEO improvements',
        'Content optimization',
        'Local SEO for nonprofit visibility'
      ]
    },

    {
      icon: 'fa-solid fa-share-nodes',
      title: 'Social Media Management',
      description: 'Build and engage your community with compelling content and strategic social media presence across all major platforms.',
      ctaLink: '/contact',
      offers: [
        'Platform strategy development',
        'Content calendar creation',
        'Community management',
        'Social media advertising',
        'Influencer partnerships',
        'Analytics and performance tracking'
      ]
    },

    {
      icon: 'fa-solid fa-globe',
      title: 'Website Development & Optimization',
      description: 'Modern, responsive websites optimized for conversions, accessibility, and donor engagement.',
      ctaLink: '/contact',
      offers: [
        'Custom website design and development',
        'Mobile-responsive design',
        'Donation integration setup',
        'Content management system',
        'Website maintenance and updates',
        'Performance optimization'
      ]
    },

    {
      icon: 'fa-solid fa-ribbon',
      title: 'Google Grants Management',
      description: 'Maximize your $10,000 monthly Google Ad Grant to drive qualified traffic and increase donations.',
      ctaLink: '/contact',
      offers: [
        'Google Grants application assistance',
        'Account setup and configuration',
        'Keyword strategy and ad creation',
        'Campaign optimization',
        'Compliance monitoring',
        'Monthly performance reporting'
      ]
    },

    {
      icon: 'fa-regular fa-envelope',
      title: 'Email Marketing & Donor Retention',
      description: 'Nurture donor relationships and improve retention with personalized email campaigns and automation.',
      ctaLink: '/contact',
      offers: [
        'Email strategy development',
        'Newsletter design and creation',
        'Automated email sequences',
        'Donor segmentation',
        'A/B testing optimization',
        'List growth strategies'
      ]
    },
  ]


}
