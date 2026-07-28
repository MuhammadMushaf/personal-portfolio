import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from '../../shared/ui/button/button';
import { Card } from '../../shared/ui/card/card';
import { Tag } from '../../shared/ui/tag/tag';
import { PROJECTS } from '../../core/data/projects.data';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Button, Card, Tag],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  featuredProjects = PROJECTS.slice(0, 3);
}
