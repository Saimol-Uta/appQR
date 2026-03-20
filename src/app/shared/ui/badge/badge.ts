import { Component, HostBinding, Input } from '@angular/core';

@Component({
  selector: 'app-badge',
  standalone: true,
  templateUrl: './badge.html',
  styleUrls: ['./badge.css']
})
export class Badge {
  @Input() variant: 'default' | 'success' | 'warning' | 'danger' | 'info' = 'default';
  @Input() size: 'sm' | 'md' = 'md';
  @Input() rounded = true;

  @HostBinding('class')
  get hostClass() {
    return `ui-badge ui-badge--${this.variant} ui-badge--${this.size} ${this.rounded ? 'ui-badge--rounded' : ''}`;
  }
}