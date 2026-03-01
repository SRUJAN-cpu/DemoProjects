import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrl: './hero.css'
})
export class HeroComponent {
  trustBadges = [
    { icon: '✓', label: 'Dermatologist Tested' },
    { icon: '✓', label: 'Cruelty Free' },
    { icon: '✓', label: 'No Harmful Additives' },
  ];
}
