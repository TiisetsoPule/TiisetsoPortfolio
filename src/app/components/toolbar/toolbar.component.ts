import { Component } from '@angular/core';

@Component({
  selector: 'app-toolbar',
  templateUrl: './toolbar.component.html',
  styleUrls: ['./toolbar.component.scss']
})
export class ToolbarComponent {
  menuItems: any[] = [
    {label: 'home', id: 'home', route: '/home'},
    {label: 'about', id: 'about', route: '/about'},
    {label: 'projects', id: 'projects', route: '/projects'},
    {label: 'contact', id: 'contact', route: '/contact'}
  ]

  scrollInToView(id: any){
    const element = document.getElementById(id)
    console.log(element)
    element?.scrollIntoView({behavior: 'smooth'})
  }
}
