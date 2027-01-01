import { AfterViewInit, Component, OnDestroy, ElementRef, NgZone, ViewChild } from '@angular/core';

interface Tech {
  name: string;
  icon: string;
}

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss']
})
export class SkillsComponent implements AfterViewInit, OnDestroy{

  @ViewChild('rowLeft')  rowLeftEl!:  ElementRef<HTMLDivElement>;
  @ViewChild('rowRight') rowRightEl!: ElementRef<HTMLDivElement>;

  private rafId: number | null = null;
  private posLeft  = 0;
  private posRight = 0;
  private halfLeft  = 0;
  private halfRight = 0;
  private speed = 0.6; // px per frame — increase to go faster
 
  // ── Tech items ────────────────────────────────────────────────
 
  rowOne: Tech[] = [
    { name: 'Angular',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg' },
    { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
    { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
    { name: 'Node.js',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
    { name: 'Express',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
    { name: 'MongoDB',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
    { name: 'HTML5',      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
    { name: 'CSS3',       icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  ];
 
  rowTwo: Tech[] = [
    { name: 'Git',        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
    { name: 'GitHub',     icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
    { name: 'Docker',     icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
    { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
    { name: 'Firebase',   icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' },
    { name: 'SCSS',       icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg' },
    { name: 'VS Code',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
    // { name: 'Linux',      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg' },
  ];
 
  // Duplicate each row so the loop is seamless
  get rowOneDouble(): Tech[] { return [...this.rowOne, ...this.rowOne]; }
  get rowTwoDouble(): Tech[] { return [...this.rowTwo, ...this.rowTwo]; }
 
  constructor(private ngZone: NgZone) {}
 
  ngAfterViewInit(): void {
    // Wait one frame so the DOM has rendered and scrollWidth is available
    requestAnimationFrame(() => {
      this.halfLeft  = this.rowLeftEl.nativeElement.scrollWidth  / 2;
      this.halfRight = this.rowRightEl.nativeElement.scrollWidth / 2;
 
      // Row 2 starts at -half so it scrolls in the opposite direction
      this.posRight = -this.halfRight;
 
      // Run animation loop OUTSIDE Angular's zone so it doesn't trigger
      // unnecessary change detection on every frame
      this.ngZone.runOutsideAngular(() => this.animate());
    });
  }
 
  ngOnDestroy(): void {
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
  }
 
  private animate(): void {
    // Row 1 — moves LEFT (negative direction)
    this.posLeft -= this.speed;
    if (Math.abs(this.posLeft) >= this.halfLeft) {
      this.posLeft = 0; // snap back — seamless because track is duplicated
    }
    this.rowLeftEl.nativeElement.style.transform = `translateX(${this.posLeft}px)`;
 
    // Row 2 — moves RIGHT (positive direction)
    this.posRight += this.speed;
    if (this.posRight >= 0) {
      this.posRight = -this.halfRight; // snap back
    }
    this.rowRightEl.nativeElement.style.transform = `translateX(${this.posRight}px)`;
 
    this.rafId = requestAnimationFrame(() => this.animate());
  }
}
