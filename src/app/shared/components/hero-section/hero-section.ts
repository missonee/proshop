import { Component, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-hero-section',
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.scss',
})
export class HeroSection {
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly highlight = input.required<string>();
  readonly description = input.required<string>();
  readonly actionLabel = input.required<string>();
  readonly actionHref = input.required<string>();
  readonly actionIcon = input('arrow_downward');
  readonly artIcon = input('shopping_bag');
  readonly actionClick = output<MouseEvent>();
}
