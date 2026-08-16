import { Component } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { Footer } from '../footer/footer';
import { CallAction } from '../call-action/call-action';

interface value{
  title: string;
  description: string;
  icon:string;
}

interface Leader {
  name: string;
  role: string;
  image: string;
  bio: string;
}
@Component({
  selector: 'app-about',
  imports: [Navbar,Footer, CallAction],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
 values: value[] = [
  {title: 'Impact-Driven', description: 'We measure our success by the positive change we help create in communities across Africa and beyond.', icon: 'fa-solid fa-bullseye'},
  {title: 'People-Centered', description: 'We believe in empowering both our clients and our team of African digital professionals.', icon: 'fa-solid fa-user-group'},
  {title: 'Passionate Service', description: "Our commitment to Africa's development drives everything we do.", icon: 'fa-regular fa-heart'},

  {title: 'Global Perspective', description: "We bring international best practices while understanding local contexts.", icon: 'fa-solid fa-globe'},
 ];

 leaders: Leader[] = [
    {
      name: 'Blessing James',
      role: 'Director of Strategy',
      image: 'blessing-james.jpeg',
      bio: 'Leading the development of innovative digital marketing strategies that drive growth and impact for our NGO clients.'
    },
    {
      name: 'Michael Ahaoma Wisdom',
      role: 'Director of Operations',
      image: 'michael-ahaoma.jpeg',
      bio: 'Overseeing day-to-day operations and ensuring seamless delivery of digital marketing services to our NGO clients.'
    },
    {
      name: 'Obi Goodness C.',
      role: 'Head of Social Media Communications & Digital Marketing',
      image: 'obi-goodness.jpeg',
      bio: 'Leading our social media and digital marketing efforts to enhance the online presence and engagement of our NGO clients.'
    },
    {
      name: 'Victor T. Aderibigbe',
      role: 'Head of Web Development & Design',
      image: 'victor-aderibigbe.webp',
      bio: 'Leading the development of innovative web solutions that drive growth and impact for our NGO clients.'
    }
  ];

}
