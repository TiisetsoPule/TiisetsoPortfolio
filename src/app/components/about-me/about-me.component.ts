import { Component } from '@angular/core';

@Component({
  selector: 'app-about-me',
  templateUrl: './about-me.component.html',
  styleUrls: ['./about-me.component.scss']
})
export class AboutMeComponent {
  contactScroll: any[] = [
    {id: 'contact', route: '/contact'},
  ]

  scrollInToView(id: any){
    const element = document.getElementById(id)
    console.log(element)
    element?.scrollIntoView({behavior: 'smooth'})
  }

}
