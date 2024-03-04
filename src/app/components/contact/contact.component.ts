import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { GetMessageService } from 'src/app/services/get-message.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {

  contactMeForm: FormGroup;

  constructor(private msgSev: GetMessageService){
    this.contactMeForm = new FormGroup({
      name: new FormControl('', [Validators.required, Validators.minLength(3)]),
      email: new FormControl('', [Validators.required, Validators.pattern(/^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/)]),
      text: new FormControl('', [Validators.required, Validators.minLength(5)])
    })
  }

  submitMsg(){
    if(this.contactMeForm.invalid) return;

    let formValue = this.contactMeForm.value;
    console.log(formValue)

    this.msgSev.addMessage('/add-message', formValue)
      .subscribe({
        next: (res: any) => {
          console.log(res)
          this.contactMeForm.reset();
        },
        error: (err: any) => console.log('Error', err),
        complete: () => {}
      })
  }

}
