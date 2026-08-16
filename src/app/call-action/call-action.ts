import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
interface service {
  icon: string
  describe: string
  title: string
  link: string
}


interface feature {
  title: string;
  description: string;
  icon: string;
}
@Component({
  selector: 'app-call-action',
  imports: [RouterLink],
  templateUrl: './call-action.html',
  styleUrl: './call-action.css',
})
export class CallAction {
  consultationLink = '/contact';
  servicesLink = '/services';


  ctaFeatures: feature[] = [
    { title: 'Quick Turnaround', description: 'Fast response times and efficient project delivery to meet your timeline', icon: 'fa-regular fa-calendar-days' },

    { title: 'Dedicated Support', description: 'Personal account management and responsive customer service.', icon: 'fa-solid fa-phone' },
  ]
}
