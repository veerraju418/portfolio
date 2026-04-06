import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { ResumeDataService } from '../../core/services/resume-data.service';

@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.scss',
  animations: [
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        animate('0.8s cubic-bezier(0.4, 0, 0.2, 1)',
          style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ]),
    trigger('countUp', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('2s ease-out', style({ opacity: 1 }))
      ])
    ])
  ]
})
export class About implements OnInit {
  summary = '';
  achievements: any[] = [];

  constructor(private resumeDataService: ResumeDataService) {}

  ngOnInit() {
    const data = this.resumeDataService.getPortfolioData();
    this.summary = data.summary;
    this.achievements = data.achievements;
  }
}
