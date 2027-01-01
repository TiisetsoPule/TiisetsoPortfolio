import { Injectable } from '@angular/core';
import emailjs, { EmailJSResponseStatus } from '@emailjs/browser';
//  {EmailJSResponseStatus}
import { environment } from 'src/environments/environment';

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

export type SendStatus = 'idle' | 'sending' | 'success' | 'error';

@Injectable({
  providedIn: 'root'
})
export class EmailService {

  constructor() {
    // Initialise once when the service is first injected
    emailjs.init({ publicKey: environment.emailJs.publicKey });
  }
 
  /**
   * Sends a contact-form email via EmailJS.
   * Returns a Promise so the component can await it and react to success/failure.
   */
  async sendContactEmail(payload: ContactPayload): Promise<EmailJSResponseStatus> {
    const templateParams = {
      from_name:    payload.name,
      from_email:   payload.email,
      message:      payload.message,
    };
 
    return emailjs.send(
      environment.emailJs.serviceId,
      environment.emailJs.templateId,
      templateParams
    );
  }
}
