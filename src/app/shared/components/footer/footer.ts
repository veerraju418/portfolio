import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { ResumeDataService } from '../../../core/services/resume-data.service';

@Component({
  selector: 'app-footer',
  imports: [CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
  animations: [
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('0.6s cubic-bezier(0.4, 0, 0.2, 1)',
          style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class Footer implements OnInit {
  currentYear = new Date().getFullYear();
  socialLinks: any[] = [];

  constructor(private resumeDataService: ResumeDataService) {}

  ngOnInit() {
    const data = this.resumeDataService.getPortfolioData();
    this.socialLinks = data.socialLinks;
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
