import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { EmailService, SendStatus } from 'src/app/services/email.service';

@Component({
  selector: 'app-contact-form',
  templateUrl: './contact-form.component.html',
  styleUrls: ['./contact-form.component.scss'],
})
export class ContactFormComponent {
  contactMeForm: FormGroup;
  sendStatus: SendStatus = 'idle';

  constructor(private emailService: EmailService) {
    this.contactMeForm = new FormGroup({
      name:  new FormControl('', [Validators.required, Validators.minLength(3)]),
      email: new FormControl('', [
        Validators.required,
        Validators.pattern(/^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/)
      ]),
      text:  new FormControl('', [Validators.required, Validators.minLength(5)])
    });
  }

  get isSending(): boolean {return this.sendStatus === 'sending'};
  get isSuccess(): boolean {return this.sendStatus === 'success'};
  get isError(): boolean {return this.sendStatus === 'error'};

  async onSubmit(): Promise<void>{
    if (this.contactMeForm.invalid) {
      this.contactMeForm.markAllAsTouched();
      return;
    }
  
    this.sendStatus = 'sending';

    try {
      await this.emailService.sendContactEmail({
        name:    this.contactMeForm.value.name,
        email:   this.contactMeForm.value.email,
        message: this.contactMeForm.value.text,
      });
 
      this.sendStatus = 'success';
      this.contactMeForm.reset();
 
      // Reset status back to idle after 5 seconds
      setTimeout(() => (this.sendStatus = 'idle'), 5000);
 
    } catch (error) {
      console.error('EmailJS error:', error);
      this.sendStatus = 'error';
 
      // Reset status back to idle after 5 seconds
      setTimeout(() => (this.sendStatus = 'idle'), 5000);
    }
  }
}
