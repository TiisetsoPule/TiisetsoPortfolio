import { Component, OnInit, OnDestroy } from '@angular/core';

interface Module {
  label: string;
  cssClass: string;
}

interface CodeLine {
  num: number;
  parts: CodePart[];
}

interface CodePart {
  text: string;
  cssClass?: string;
}


@Component({
  selector: 'app-code-card',
  templateUrl: './code-card.component.html',
  styleUrls: ['./code-card.component.scss']
})

export class CodeCardComponent implements OnInit, OnDestroy {

  // --- Developer props ---
  name     = 'Tiisetso Pule';
  role     = 'Software Deverloper';
  passion  = 'Building Scalable Solutions';

  // --- Typewriter state ---
  typedPassion   = '';
  cursorVisible  = true;

  // --- Line reveal state ---
  visibleLines: boolean[] = new Array(10).fill(false);

  // --- MEAN stack modules ---
  modules: Module[] = [
    { label: 'ANGULAR',     cssClass: 'mod-angular' },
    { label: 'EXPRESS',     cssClass: 'mod-express' },
    { label: 'NODE.JS',     cssClass: 'mod-node'    },
    { label: 'MONGODB',     cssClass: 'mod-mongo'   },
    { label: 'TYPESCRIPT',  cssClass: 'mod-ts'      },
  ];

  // --- Code lines (built from props) ---
  get codeLines(): CodeLine[] {
    return [
      { num: 1,  parts: [] },
      { num: 2,  parts: [
        { text: 'import',       cssClass: 'code-keyword' },
        { text: ' { ',          cssClass: 'code-brace'   },
        { text: 'Developer',    cssClass: 'code-import'  },
        { text: ' } ',          cssClass: 'code-brace'   },
        { text: 'from',         cssClass: 'code-keyword' },
        { text: " './universe'", cssClass: 'code-string' },
        { text: ';',            cssClass: 'code-semi'    },
      ]},
      { num: 3,  parts: [
        {text: '// Software Engineer', cssClass: 'code-comment'}
      ] },
      { num: 4,  parts: [
        { text: 'const ',       cssClass: 'code-keyword' },
        { text: 'Portfolio',    cssClass: 'code-fn'      },
        { text: ' = ',          cssClass: 'code-op'      },
        // { text: '() ',          cssClass: 'code-paren'   },
        // { text: '=> ',          cssClass: 'code-op'      },
        { text: '{',            cssClass: 'code-brace'   },
      ]},
      // { num: 5,  parts: [
      //   { text: '  return ',    cssClass: 'code-keyword' },
      //   { text: '(',            cssClass: 'code-paren'   },
      // ]},
      // { num: 6,  parts: [
      //   { text: '    <Developer', cssClass: 'code-tag'  },
      // ]},
      { num: 7,  parts: [
        { text: '      name',   cssClass: 'code-attr'    },
        { text: ':',            cssClass: 'code-op'      },
        { text: `"${this.name}"`, cssClass: 'code-string' },
      ]},
      { num: 8,  parts: [
        { text: '      role',   cssClass: 'code-attr'    },
        { text: ':',            cssClass: 'code-op'      },
        { text: `"${this.role}"`, cssClass: 'code-string' },
      ]},
      { num: 9,  parts: [
        { text: '      passion', cssClass: 'code-attr'   },
        { text: ':',             cssClass: 'code-op'     },
        // passion value is rendered separately in the template for typewriter effect
      ]},
      { num: 10, parts: [
        { text: ' };', cssClass: 'code-brace' },
      ]},
    ];
  }

  private lineTimers:    ReturnType<typeof setTimeout>[] = [];
  private typeInterval:  ReturnType<typeof setInterval> | null = null;
  private cursorInterval:ReturnType<typeof setInterval> | null = null;
  private typeTimeout:   ReturnType<typeof setTimeout> | null = null;

  ngOnInit(): void {
    this.startLineReveal();
    this.startTypewriter();
    this.startCursorBlink();
  }

  ngOnDestroy(): void {
    this.lineTimers.forEach(t => clearTimeout(t));
    if (this.typeInterval)   clearInterval(this.typeInterval);
    if (this.cursorInterval) clearInterval(this.cursorInterval);
    if (this.typeTimeout)    clearTimeout(this.typeTimeout);
  }

  private startLineReveal(): void {
    this.visibleLines.forEach((_, i) => {
      const t = setTimeout(() => {
        this.visibleLines[i] = true;
      }, i * 120);
      this.lineTimers.push(t);
    });
  }

  private startTypewriter(): void {
    this.typeTimeout = setTimeout(() => {
      let i = 0;
      this.typeInterval = setInterval(() => {
        this.typedPassion = this.passion.slice(0, i + 1);
        i++;
        if (i >= this.passion.length && this.typeInterval) {
          clearInterval(this.typeInterval);
          this.typeInterval = null;
        }
      }, 45);
    }, 1400);
  }

  private startCursorBlink(): void {
    this.cursorInterval = setInterval(() => {
      this.cursorVisible = !this.cursorVisible;
    }, 530);
  }
}