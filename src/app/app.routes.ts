import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then(m => m.Home)
  },
  {
    path: 'projects',
    loadComponent: () => import('./features/projects/projects').then(m => m.Projects)
  },
  {
    path: 'projects/:id',
    loadComponent: () => import('./features/project-detail/project-detail').then(m => m.ProjectDetail)
  },
  {
    path: 'experience',
    loadComponent: () => import('./features/experience/experience').then(m => m.Experience)
  },
  {
    path: 'about',
    loadComponent: () => import('./features/about/about').then(m => m.About)
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact').then(m => m.Contact)
  },
  {
    path: 'articles',
    loadComponent: () => import('./features/articles/articles').then(m => m.Articles)
  },
  {
    path: 'resume',
    loadComponent: () => import('./features/resume/resume').then(m => m.Resume)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
