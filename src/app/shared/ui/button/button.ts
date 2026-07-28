import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-button',
  imports: [CommonModule],
  templateUrl: './button.html',
  styleUrl: './button.scss'
})
export class Button {
  @Input() variant: 'primary' | 'ghost' = 'primary';
  @Input() disabled = false;
  @Input() class = '';

  getClasses(): string {
    const base = 'inline-flex items-center justify-center px-6 py-3 rounded-md font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary focus:ring-offset-background disabled:opacity-50 disabled:cursor-not-allowed';
    
    const variants = {
      primary: 'bg-primary text-white hover:bg-primaryHover border border-transparent',
      ghost: 'bg-transparent text-foreground border border-border hover:bg-surface'
    };

    return `${base} ${variants[this.variant]} ${this.class}`;
  }

  onClick() {
    // Component click handler
  }
}
