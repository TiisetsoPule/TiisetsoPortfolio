import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent {

  projects: any[] = [
    {Image: '../../../assets/Images/Untitled_design__2_-removebg-preview.png',Title: 'Memory Game', Summary: `This is a memory game where the user has to match \ two of the same cards to win.
   `},
    {Image: '../../../assets/Images/Untitled design (1).png',Title: 'NetCare MediCross', Summary: `Wilsonport is a multiservice logistics and transport company \
    and I created their website from scratch using the frontend \ 
    tools I know.`},
    {Image: '../../../assets/Images/Untitled design (1).png',Title: 'NetCare MediCross', Summary: `Wilsonport is a multiservice logistics and transport company \
    and I created their website from scratch using the frontend \
    tools I know.`},
  ];

  caseStudy: any[] = [
    {CloneName: 'NetCare MediCross Clone'}
  ]
}
