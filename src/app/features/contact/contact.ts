import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { ResumeDataService } from '../../core/services/resume-data.service';

@Component({
  selector: 'app-contact',
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  animations: [
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        animate('0.8s cubic-bezier(0.4, 0, 0.2, 1)',
          style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ]),
    trigger('slideInLeft', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(-30px)' }),
        animate('0.8s cubic-bezier(0.4, 0, 0.2, 1)',
          style({ opacity: 1, transform: 'translateX(0)' }))
      ])
    ]),
    trigger('slideInRight', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(30px)' }),
        animate('0.8s cubic-bezier(0.4, 0, 0.2, 1)',
          style({ opacity: 1, transform: 'translateX(0)' }))
      ])
    ])
  ]
})
export class Contact implements OnInit {
  contactForm = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  socialLinks: any[] = [];
  isSubmitting = false;
  submitMessage = '';

  private readonly CONTACT_EMAIL = 'veerrajusingamsetti54@gmail.com';

  constructor(private resumeDataService: ResumeDataService) {}

  ngOnInit() {
    const data = this.resumeDataService.getPortfolioData();
    this.socialLinks = data.socialLinks;
  }

  onSubmit() {
    if (!this.isFormValid()) {
      return;
    }

    this.isSubmitting = true;
    this.submitMessage = '';

    const subject = this.contactForm.subject || 'Portfolio Contact';
    const body = `Name: ${this.contactForm.name}\r\nEmail: ${this.contactForm.email}\r\n\r\n${this.contactForm.message}`;
    const mailtoLink = `mailto:${this.CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
    this.submitMessage = 'Opening your email client to send the message.';
    this.isSubmitting = false;
    this.resetForm();
  }

  isFormValid(): boolean {
    return !!(this.contactForm.name && this.contactForm.email && this.contactForm.message);
  }

  resetForm() {
    this.contactForm = {
      name: '',
      email: '',
      subject: '',
      message: ''
    };
  }
}
