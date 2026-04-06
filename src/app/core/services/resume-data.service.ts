import { Injectable } from '@angular/core';
import {
  PortfolioData,
  SkillCategory,
  ExperienceItem,
  Project,
  Strength,
  SocialLink,
  Achievement,
} from '../models/portfolio.model';

@Injectable({
  providedIn: 'root'
})
export class ResumeDataService {
  private portfolioData: PortfolioData = {
    name: 'Veerraju Singamsetti',
    title: 'Full Stack Developer',
    tagline: 'Building scalable, high-performance applications with Java, Spring Boot & Angular',
    email: 'veerrajusingamsetti54@gmail.com',
    phone: '6281958370',
    linkedin: 'https://www.linkedin.com/in/veerraju-singamsetti-5099131b3/',
    summary: 'Full Stack Developer with 3 years of professional experience specializing in building scalable enterprise applications. Expertise in crafting high-performance frontends using Angular (v14+) and developing robust, secure backends with Java and Spring Boot. Proven track record at ADP in optimizing application performance by 30% and bridging the gap between complex UI requirements and efficient API design.',
    
    skills: [
      {
        name: 'Frontend',
        icon: '💻',
        skills: [
          { name: 'Angular v10+' },
          { name: 'TypeScript' },
          { name: 'JavaScript' },
          { name: 'RxJS' },
          { name: 'Signals' },
          { name: 'NgRx' },
          { name: 'HTML5' },
          { name: 'CSS3' },
          { name: 'Micro-Frontends' },
        ]
      },
      {
        name: 'Backend',
        icon: '🔧',
        skills: [
          { name: 'Java' },
          { name: 'Spring Boot' },
          { name: 'Spring Security' },
          { name: 'Spring Data JPA' },
          { name: 'Hibernate' },
          { name: 'REST APIs' },
          { name: 'Microservices Architecture' },
        ]
      },
      {
        name: 'Database & Cloud',
        icon: '☁️',
        skills: [
          { name: 'PostgreSQL' },
          { name: 'SQL' },
          { name: 'AWS S3' },
          { name: 'AWS' },
        ]
      },
      {
        name: 'Tools & DevOps',
        icon: '⚙️',
        skills: [
          { name: 'Git' },
          { name: 'Docker' },
          { name: 'Postman' },
          { name: 'Jenkins' },
          { name: 'Jira' },
          { name: 'Bitbucket' },
          { name: 'Agile/Scrum' },
        ]
      },
      {
        name: 'Testing',
        icon: '✅',
        skills: [
          { name: 'Jasmine' },
          { name: 'Karma' },
          { name: 'JUnit' },
          { name: 'Mockito' },
        ]
      },
      {
        name: 'AI Tools',
        icon: '🤖',
        skills: [
          { name: 'Github Copilot' },
          { name: 'Amazon Q' },
          { name: 'Claude' },
        ]
      },
    ],

    experience: [
      {
        company: 'ADP',
        role: 'Full Stack Developer',
        duration: 'July 2023 – Present',
        location: 'Hyderabad',
        achievements: [
          'Contributed to the ADP Tax Credits Processing System, ensuring seamless data flow between Angular UI and Java-based microservices.',
          'Built 50+ modular, reusable Angular components (AG-Grids, dynamic forms, real-time dashboards) designed for high-volume tax data visualization.',
          'Developed 30+ scalable RESTful APIs using Spring Boot, defining clear JSON contracts that streamlined frontend-backend integration.',
          'Improved UI performance by 30% by implementing an RxJS-based state management store, reducing redundant API calls through smart caching strategies.',
          'Participated in end-to-end debugging, tracing issues from the UI through the API layer to the PostgreSQL database to resolve complex production issues.',
          'Actively participated in technical discussions during Sprint planning to evaluate the feasibility of new features and ensure backend services could support proposed UI enhancements.',
        ],
        technologies: ['Angular', 'Spring Boot', 'Java', 'PostgreSQL', 'RxJS', 'Apache']
      },
      {
        company: 'ADP',
        role: 'GPT Intern',
        duration: 'July 2022 – November 2022',
        location: 'Hyderabad',
        achievements: [
          'Built interactive dashboards and filter-based UI views using Angular.',
          'Resolved UI bugs and improved stability across multiple modules.',
          'Gained foundational knowledge in enterprise Angular architecture and best practices.',
        ],
        technologies: ['Angular', 'TypeScript', 'Web Development']
      }
    ],

    projects: [
      {
        id: 'seatpulse',
        title: 'SeatPulse – Full Stack Bus Booking Platform',
        description: 'A complete full-stack bus booking platform with real-time seat availability, secure authentication, and automated notifications.',
        longDescription: 'Architected and developed a complete bus booking platform from database schema to responsive frontend. Implemented stateless authentication with JWT, optimized dynamic seat layouts using PostgreSQL JSONB, and integrated AWS S3 for media storage.',
        featured: true,
        technologies: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'Angular', 'TypeScript', 'PostgreSQL', 'AWS S3', 'Responsive Design'],
        features: [
          'Real-time seat availability and booking management',
          'Stateless JWT-based authentication with role-based access control',
          'Dynamic seat layout configuration using PostgreSQL JSONB',
          'AWS S3 integration for scalable media storage',
          'Automated email notifications on booking confirmation',
          'RESTful API with comprehensive error handling',
          'Responsive Angular frontend for desktop and mobile'
        ],
        image: '/assets/images/seatpulse.png'
      },
      {
        id: 'fuzzy-search',
        title: 'Client Search (Fuzzy Matching)',
        description: 'Intelligent search algorithm handling typos in enterprise sales dashboards.',
        longDescription: 'Engineered a fuzzy search algorithm using confidence scoring to handle typos and misspellings in client searches, improving search accuracy to 95%+ across 100+ clients in the enterprise dashboard.',
        technologies: ['Java', 'Spring Boot', 'Search Algorithms', 'Data Structures'],
        features: [
          'Confidence-based scoring mechanism',
          'Typo handling and fuzzy matching',
          'Optimized for 100+ client records',
          '95%+ search accuracy'
        ]
      },
      {
        id: 'call-scheduling',
        title: 'Call Scheduling Dashboard',
        description: 'Full-stack utility automating meeting lifecycle with Outlook/Webex integration.',
        longDescription: 'Built a comprehensive dashboard integrating Outlook and Webex APIs to automate end-to-end meeting scheduling for the sales department, reducing manual effort and scheduling errors.',
        technologies: ['Angular', 'Spring Boot', 'Outlook API', 'Webex API', 'TypeScript'],
        features: [
          'Outlook calendar integration',
          'Webex meeting scheduling',
          'Automated meeting lifecycle management',
          'Time zone handling',
          'Sales team productivity tool'
        ]
      }
    ],

    achievements: [
      {
        icon: '📅',
        number: '3+',
        label: 'Years Professional Experience'
      },
      {
        icon: '⚡',
        number: '30%',
        label: 'Perf Improvement'
      },
      {
        icon: '🎯',
        number: '50+',
        label: 'Components Built'
      },
      {
        icon: '✨',
        number: '100%',
        label: 'End-to-End Ownership'
      }
    ],

    strengths: [
      {
        icon: '🎯',
        title: 'End-to-End Ownership',
        description: 'Ability to take a feature from database schema design to UI deployment. No handoffs, complete responsibility for results.'
      },
      {
        icon: '⚡',
        title: '30% Performance Wins & Problem Solving',
        description: 'Strong foundation in Data Structures and Algorithms applied to real-world optimization. Proven track record of 30% UI performance improvement through state management optimization.'
      },
      {
        icon: '🚀',
        title: 'Modern Tech Adoption',
        description: 'Quick to adopt latest industry standards like Angular Signals and Java 17+ features. Proficient with AI tools (Copilot, Claude, Amazon Q) for efficient, quality code.'
      }
    ],

    socialLinks: [
      {
        name: 'LinkedIn',
        url: 'https://www.linkedin.com/in/veerraju-singamsetti-5099131b3/',
        icon: '🔗',
        label: 'Connect on LinkedIn'
      },
      {
        name: 'Email',
        url: 'mailto:veerrajusingamsetti54@gmail.com',
        icon: '📧',
        label: 'Send Email'
      },
      {
        name: 'Phone',
        url: 'tel:+916281958370',
        icon: '📱',
        label: 'Call Me'
      }
    ]
  };

  constructor() { }

  getPortfolioData(): PortfolioData {
    return this.portfolioData;
  }

  getSkills(): SkillCategory[] {
    return this.portfolioData.skills;
  }

  getExperience(): ExperienceItem[] {
    return this.portfolioData.experience;
  }

  getProjects(): Project[] {
    return this.portfolioData.projects;
  }

  getFeaturedProject(): Project | undefined {
    return this.portfolioData.projects.find(p => p.featured);
  }

  getAchievements(): Achievement[] {
    return this.portfolioData.achievements;
  }

  getStrengths(): Strength[] {
    return this.portfolioData.strengths;
  }

  getSocialLinks(): SocialLink[] {
    return this.portfolioData.socialLinks;
  }
}
