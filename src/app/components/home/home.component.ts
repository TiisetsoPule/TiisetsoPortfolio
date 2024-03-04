import { Component, OnInit } from '@angular/core';
import { VistorCountService } from 'src/app/services/vistor-count.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit{

  projectsScroll: any[] = [
    {id: 'projects', route: '/projects'},
  ]

  constructor(private visitorCountService: VistorCountService) {
  }

  // ngOnInit() {
  //   this.visitorCountService.incrementCount('/get-visitor')
  //   .subscribe({
  //     next: (res: any) => {
  //       console.log('Visitor count:', res);
  //     },
  //     error: (err: any) => console.error('Failed to increment visitor count:', err),
  //     complete: () => { }
  //   })
  // }

  ngOnInit(): void {
    this.visitorCountService.incrementVisitorCount()  
    
  }


  scrollInToView(id: any){
    const element = document.getElementById(id)
    console.log(element)
    element?.scrollIntoView({behavior: 'smooth'})
  }
}
