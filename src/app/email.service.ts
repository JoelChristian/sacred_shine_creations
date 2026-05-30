import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class EmailService {
  sendOrderEmail(order: any): Promise<void> {
    // EmailJS browser integration
    // You must configure your EmailJS service, template, and user ID
    // See: https://www.emailjs.com/docs/examples/angular/
    const serviceID = 'YOUR_EMAILJS_SERVICE_ID';
    const templateID = 'YOUR_EMAILJS_TEMPLATE_ID';
    const userID = 'YOUR_EMAILJS_USER_ID';

    // Prepare template params
    const templateParams = {
      ...order,
      to_email: 'sacredshinecreations@gmail.com',
      from_email: 'sacredshinecreations@gmail.com',
    };

    return new Promise((resolve, reject) => {
      // @ts-ignore
      if (!window.emailjs) {
        reject('EmailJS SDK not loaded');
        return;
      }
      // @ts-ignore
      window.emailjs.send(serviceID, templateID, templateParams, userID)
        .then(() => resolve())
        .catch((err: any) => reject(err));
    });
  }
}
