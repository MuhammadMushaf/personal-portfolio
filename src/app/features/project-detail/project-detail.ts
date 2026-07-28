import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Tag } from '../../shared/ui/tag/tag';
import { Button } from '../../shared/ui/button/button';
import { Project, PROJECTS } from '../../core/data/projects.data';

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink, Tag, Button, CommonModule],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss'
})
export class ProjectDetail implements OnInit {
  project = signal<Project | undefined>(undefined);
  nextProject = signal<Project | undefined>(undefined);
  prevProject = signal<Project | undefined>(undefined);

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      const currentIndex = PROJECTS.findIndex(p => p.id === id);
      
      if (currentIndex !== -1) {
        this.project.set(PROJECTS[currentIndex]);
        this.prevProject.set(currentIndex > 0 ? PROJECTS[currentIndex - 1] : undefined);
        this.nextProject.set(currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : undefined);
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        this.project.set(undefined);
      }
    });
  }
}
