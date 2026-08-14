import { Component } from '@angular/core';

interface value{
  title: string;
  description: string;
  icon:string;
}
@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
 values: value[] = [
  {title: 'Impact-Driven', description: 'We measure our success by the positive change we help create in communities across Africa and beyond.', icon: 'fa-solid fa-bullseye'},
  {title: 'People-Centered', description: 'We believe in empowering both our clients and our team of African digital professionals.', icon: 'fa-solid fa-user-group'},
  {title: 'Passionate Service', description: "Our commitment to Africa's development drives everything we do.", icon: 'fa-regular fa-heart'},

  {title: 'Global Perspective', description: "We bring international best practices while understanding local contexts.", icon: 'fa-solid fa-globe'},
 ]

}
