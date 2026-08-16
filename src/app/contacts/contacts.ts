import { Component } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { Footer } from '../footer/footer';

interface item{
  title: string;
  icon: string;
  subtitle: string;
  value: string;
  link?:string;
}

interface point{
  title: string;
  description: string;
}

interface service{

}

interface faq{
  question: string;
  answer: string;
}

@Component({
  selector: 'app-contacts',
  imports: [Navbar, Footer],
  templateUrl: './contacts.html',
  styleUrl: './contacts.css',
})
export class Contacts {

  contactChannels: item[] = [
    {title:'Email',
      subtitle: 'Send us an email anytime',
      value: 'info@afriktalentbridge.com',
      icon: 'fa-regular fa-envelope',
      link: 'mailto:info@afriktalentbridge.com'
    },

      {title:'Phone',
      subtitle: 'Call us during business hours',
      value: '+234 903 127 3434',
      icon: 'fa-solid fa-phone',
      link: 'tel:+234 903 127 3434'
    },
    {
      icon: 'fa-solid fa-location-dot',
      title: 'Location',
      subtitle: 'Our headquarters',
      value: 'Nigeria'
    },
    {
      icon: 'fa-regular fa-clock',
      title: 'Business Hours',
      subtitle: 'When we are available',
      value: 'Mon - Fri: 9AM - 6PM (WAT)'
    }
  ];

  whyChoosePoints: point[] = [
    {title: '50-70%', description: 'Lower costs than US-based agencies'},
    {title: 'Nonprofit', description: 'Specialization with deep sector expertise'},
    {title: 'Global', description: 'Remote team model for scalable delivery'},
    {title: 'Impact', description: "Passion-driven approach to Africa's development"},
  ];

  onSendMessage() {
    alert('Message sent')
  }

  serviceOptions: service[] = [
    'Digital Fundraising Campaigns',
    'Social Media Management',
    'Website Development & Optimization',
    'Google Grants Management',
    'Email Marketing & Donor Retention'
  ] ;

  faqs: faq[] = [
  {
      question: 'What types of nonprofits do you work with?',
      answer: 'We specialize in working with NGOs and nonprofits operating in or focused on Africa, including organizations in the US, UK, Canada, and across the African continent.'
    },
    {
      question: 'How much can I save with your services?',
      answer: 'Our clients typically save 50-70% compared to US-based agencies while receiving the same quality of work from our skilled African digital professionals.'
    },
    {
      question: 'Do you help with Google Grants?',
      answer: 'Yes! We help nonprofits apply for and manage their $10,000 monthly Google Ad Grant, maximizing this often underutilized resource for your organization.'
    },
    {
      question: 'What is your typical response time?',
      answer: 'We typically respond to inquiries within 24-48 hours during business days. For urgent matters, feel free to call us directly.'
    }  
  ];
}

