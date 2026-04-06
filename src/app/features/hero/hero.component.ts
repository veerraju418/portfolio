import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, state, style, transition, animate } from '@angular/animations';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  animations: [
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        animate('0.8s 0.2s cubic-bezier(0.4, 0, 0.2, 1)', 
          style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ]),
    trigger('fadeInUpDelay', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        animate('0.8s 0.4s cubic-bezier(0.4, 0, 0.2, 1)', 
          style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ]),
    trigger('fadeInUpDelayLarge', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        animate('0.8s 0.6s cubic-bezier(0.4, 0, 0.2, 1)', 
          style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class HeroComponent implements OnInit, OnDestroy {
  displayedText = '';
  fullText = "I'm a Full Stack Developer";
  typingSpeed = 60;
  deletingSpeed = 30;
  delayBetweenCycles = 2000;
  isDeleting = false;
  charIndex = 0;
  private typingInterval: any;

  // Code editor animation properties
  currentFileName = 'hero.component.ts';
  currentCodeSnippet = '';
  private codeRotationInterval: any;

  // Technology carousel properties
  currentTechIndex = 0;
  technologies = [
    { name: 'Angular', logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROSVsyTE3Rq2DeKnZ9DvrUCTjEv6k0NTDNvw&s' },
    { name: 'Spring Boot', logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8i4zPog-0j0JR_yZglxPhTPZXxN2iMTQ3Dw&s' },
    { name: 'PostgreSQL', logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRFK4UmCV-4Y2Z8CEw8Pzkq3UV2y0uFJA7IA&s' }
  ];
  private carouselAutoInterval: any;

  // Code snippets for different technologies
  private codeSnippets = {
    angular: `<span class="keyword">import</span> { Component, OnInit } <span class="keyword">from</span> <span class="string">'@angular/core'</span>;

<span class="decorator">@Component</span>({
  selector: <span class="string">'app-hero'</span>,
  template: <span class="string">\`
    &lt;div class="hero"&gt;
      &lt;h1&gt;{{ title }}&lt;/h1&gt;
    &lt;/div&gt;
  \`</span>,
  styles: [<span class="string">\`
    .hero { text-align: center; }
  \`</span>]
})
<span class="keyword">export class</span> <span class="class-name">HeroComponent</span> <span class="keyword">implements</span> <span class="interface">OnInit</span> {
  title = <span class="string">'Welcome to my Portfolio'</span>;

  ngOnInit() {
    <span class="comment">// Component initialization</span>
  }
}`,

    spring: `<span class="keyword">package</span> com.portfolio.api;

<span class="keyword">import</span> org.springframework.web.bind.annotation.*;
<span class="keyword">import</span> org.springframework.beans.factory.annotation.Autowired;

<span class="decorator">@RestController</span>
<span class="decorator">@RequestMapping</span>(<span class="string">"/api/projects"</span>)
<span class="keyword">public class</span> <span class="class-name">ProjectController</span> {

    <span class="annotation">@Autowired</span>
    <span class="keyword">private</span> <span class="interface">ProjectService</span> projectService;

    <span class="annotation">@GetMapping</span>
    <span class="keyword">public</span> <span class="interface">List</span>&lt;<span class="class-name">Project</span>&gt; getAllProjects() {
        <span class="keyword">return</span> projectService.findAll();
    }

    <span class="annotation">@PostMapping</span>
    <span class="keyword">public</span> <span class="class-name">Project</span> createProject(<span class="annotation">@RequestBody</span> <span class="class-name">Project</span> project) {
        <span class="keyword">return</span> projectService.save(project);
    }
}`,

    postgresql: `<span class="comment">-- Create projects table</span>
<span class="keyword">CREATE TABLE</span> projects (
    id <span class="datatype">SERIAL PRIMARY KEY</span>,
    title <span class="datatype">VARCHAR(255)</span> <span class="keyword">NOT NULL</span>,
    description <span class="datatype">TEXT</span>,
    technologies <span class="datatype">VARCHAR(500)</span>,
    github_url <span class="datatype">VARCHAR(500)</span>,
    created_at <span class="datatype">TIMESTAMP DEFAULT</span> <span class="function">CURRENT_TIMESTAMP</span>
);

<span class="comment">-- Insert sample data</span>
<span class="keyword">INSERT INTO</span> projects (title, description, technologies)
<span class="keyword">VALUES</span>
    (<span class="string">'Portfolio Website'</span>, <span class="string">'Full-stack portfolio with Angular & Spring Boot'</span>,
     <span class="string">'Angular, TypeScript, Java, Spring Boot, PostgreSQL'</span>);

<span class="comment">-- Query active projects</span>
<span class="keyword">SELECT</span> * <span class="keyword">FROM</span> projects
<span class="keyword">WHERE</span> created_at &gt;= <span class="function">CURRENT_DATE</span> - <span class="keyword">INTERVAL</span> <span class="string">'30 days'</span>
<span class="keyword">ORDER BY</span> created_at <span class="keyword">DESC</span>;`
  };

  private fileNames = {
    angular: 'hero.component.ts',
    spring: 'ProjectController.java',
    postgresql: 'projects.sql'
  };

  private techIcons = ['angular', 'spring', 'postgresql'];

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.startTypingAnimation();
    this.startCarouselAutoRotation();
    this.updateCodeForCurrentTech(); // Initialize code for first tech
  }

  startTypingAnimation() {
    this.typingInterval = setInterval(() => {
      if (!this.isDeleting) {
        // Typing
        if (this.charIndex < this.fullText.length) {
          this.displayedText += this.fullText[this.charIndex];
          this.charIndex++;
          this.cdr.detectChanges();
        } else {
          // Text fully typed, wait then start deleting
          this.isDeleting = true;
          setTimeout(() => {
            this.performDelete();
          }, this.delayBetweenCycles);
          clearInterval(this.typingInterval);
        }
      }
    }, this.typingSpeed);
  }

  performDelete() {
    this.typingInterval = setInterval(() => {
      if (this.isDeleting && this.displayedText.length > 0) {
        this.displayedText = this.displayedText.slice(0, -1);
        this.cdr.detectChanges();
      } else if (this.displayedText.length === 0) {
        // Text fully deleted, start typing again
        this.isDeleting = false;
        this.charIndex = 0;
        clearInterval(this.typingInterval);
        this.startTypingAnimation();
      }
    }, this.deletingSpeed);
  }

  scrollToSection(sectionId: string) {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }



  startCarouselAutoRotation() {
    this.carouselAutoInterval = setInterval(() => {
      this.nextTech();
    }, 3000); // Auto-advance every 3 seconds
  }

  nextTech() {
    this.currentTechIndex = (this.currentTechIndex + 1) % this.technologies.length;
    this.updateCodeForCurrentTech();
    this.cdr.detectChanges();
  }

  updateCodeForCurrentTech() {
    const techKeys = ['angular', 'spring', 'postgresql'];
    const currentTechKey = techKeys[this.currentTechIndex];

    this.currentCodeSnippet = this.codeSnippets[currentTechKey as keyof typeof this.codeSnippets];
    this.currentFileName = this.fileNames[currentTechKey as keyof typeof this.fileNames];
  }

  getLineNumbers(): number[] {
    const lines = this.currentCodeSnippet.split('\n').length;
    return Array.from({ length: lines }, (_, i) => i + 1);
  }

  ngOnDestroy() {
    if (this.typingInterval) {
      clearInterval(this.typingInterval);
    }
    if (this.carouselAutoInterval) {
      clearInterval(this.carouselAutoInterval);
    }
  }
}
