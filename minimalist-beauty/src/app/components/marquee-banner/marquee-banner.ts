import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-marquee-banner',
  imports: [CommonModule],
  templateUrl: './marquee-banner.html',
  styleUrl: './marquee-banner.css'
})
export class MarqueeBannerComponent {
  items = [
    'Dermatologist Tested',
    'No Harmful Additives',
    'Cruelty Free',
    'Clinically Proven',
    'Science Backed',
    'Affordable Actives',
    'Honest Ingredients',
    'Transparent Formulas',
  ];
}
