import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { ResumeDataService } from '../../core/services/resume-data.service';

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  animations: [
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        animate('0.8s cubic-bezier(0.4, 0, 0.2, 1)',
          style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ]),
    trigger('scaleIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.9)' }),
        animate('0.6s cubic-bezier(0.4, 0, 0.2, 1)',
          style({ opacity: 1, transform: 'scale(1)' }))
      ])
    ])
  ]
})
export class Projects implements OnInit {
  projects: any[] = [];
  featuredProject: any = null;
  otherProjects: any[] = [];

  constructor(private resumeDataService: ResumeDataService) {}

  ngOnInit() {
    this.projects = this.resumeDataService.getPortfolioData().projects;
    this.featuredProject = this.projects.find(p => p.featured);
    this.otherProjects = this.projects.filter(p => !p.featured);
  }
}
