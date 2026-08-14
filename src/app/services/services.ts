import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-services',
  imports: [RouterLink],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {
  consultationLink = '/contact'

  serviceIcon = 'fa-solid fa-arrow-trend-up';
  serviceTitle = 'Digital Fundraising Campaigns';
  serviceDescription = 'Strategic digital campaigns designed to maximize donor engagement and increase fundraising performance.';
  ctaLink = '/contact';

  offers = [
    'Multi-channel fundraising strategy development',
    'Donor journey optimization',
    'Campaign landing page creation',
    'A/B testing and optimization',
    'Performance analytics and reporting',
    'Peer-to-peer fundraising setup'
  ];

  servicesIcon = 'fa-solid fa-search';
  servicesTitle = 'Search Engine Optimization';
  servicesDescription = 'Improve your organic visibility and reach more potential donors through targeted SEO strategies tailored for nonprofits.';
  ctaLinks = '/contact';

  offer = [
    'Comprehensive SEO audit',
    'Keyword research and strategy',
    'On-page optimization',
    'Technical SEO improvements',
    'Content optimization',
    'Local SEO for nonprofit visibility'
  ];

  ServiceIcon = 'fa-solid fa-share-nodes';
  ServiceTitle = 'Social Media Management';
  ServiceDescription = 'Build and engage your community with compelling content and strategic social media presence across all major platforms.';
  CtaLinks = '/contact';

  Offer = [
    'Platform strategy development',
    'Content calendar creation',
    'Community management',
    'Social media advertising',
    'Influencer partnerships',
    'Analytics and performance tracking'
  ];

  services_Icon = 'fa-solid fa-globe';
  services_Title = 'Website Development & Optimization';
  services_Description = 'Modern, responsive websites optimized for conversions, accessibility, and donor engagement.';
  cta_Links = '/contact';

  offer_s = [
    'Custom website design and development',
    'Mobile-responsive design',
    'Donation integration setup',
    'Content management system',
    'Website maintenance and updates',
    'Performance optimization'
  ];

  serviceIcons = 'fa-solid fa-ribbon';
  serviceTitles = 'Google Grants Management';
  serviceDescriptions = 'Maximize your $10,000 monthly Google Ad Grant to drive qualified traffic and increase donations.';
  ctaLinks_s = '/contact';

  offer_five = [
    'Google Grants application assistance',
    'Account setup and configuration',
    'Keyword strategy and ad creation',
    'Campaign optimization',
    'Compliance monitoring',
    'Monthly performance reporting'
  ];


  emailIcon = 'fa-regular fa-envelope';
  emailTitle = 'Email Marketing & Donor Retention';
  emailDescription = 'Nurture donor relationships and improve retention with personalized email campaigns and automation.';
  emailCtaLink = '/contact';

  emailOffers = [
    'Email strategy development',
    'Newsletter design and creation',
    'Automated email sequences',
    'Donor segmentation',
    'A/B testing optimization',
    'List growth strategies'
  ];
}
