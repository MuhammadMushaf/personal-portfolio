import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Card } from '../../shared/ui/card/card';
import { Tag } from '../../shared/ui/tag/tag';
import { PROJECTS } from '../../core/data/projects.data';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  imports: [RouterLink, Card, Tag, CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.scss'
})
export class Projects {
  projects = signal(PROJECTS);
  activeFilter = signal<string | null>(null);

  // Exact tags requested from Prompt 6
  uniqueTags = computed(() => {
    return [
      'Java Spring Boot', 'Node.js', 'Angular', 'GraphQL', 
      'Microservices', 'REST APIs', 'Docker', 'PostgreSQL', 
      'MySQL', 'CMS / Admin Panels', 'Payment Integration', 'AWS'
    ];
  });

  filteredProjects = computed(() => {
    const filter = this.activeFilter();
    if (!filter) return this.projects();
    
    return this.projects().filter(p => {
      // Check if any tag in the project's stack includes the filter string exactly
      return p.techStack.some(t => t === filter || t.includes(filter));
    });
  });
}
