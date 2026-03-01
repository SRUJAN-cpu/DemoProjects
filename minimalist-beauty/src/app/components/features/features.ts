import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-features',
  imports: [CommonModule],
  templateUrl: './features.html',
  styleUrl: './features.css'
})
export class FeaturesComponent {
  features = [
    {
      icon: '🧪',
      title: 'Science Backed',
      description: 'Every formula is developed using peer-reviewed research and clinical evidence.',
    },
    {
      icon: '✦',
      title: 'No Fillers',
      description: 'Zero unnecessary additives. What you see on the label is exactly what\'s inside.',
    },
    {
      icon: '◎',
      title: 'Dermat Tested',
      description: 'All products are tested and approved by qualified dermatologists.',
    },
    {
      icon: '₿',
      title: 'Affordable',
      description: 'Premium actives at prices that shouldn\'t require you to choose between skincare and groceries.',
    },
  ];

  ingredientPoints = [
    'Transparent full ingredient lists — no hiding behind "fragrance"',
    'Clinically effective concentrations, not trace amounts',
    'Stable, bioavailable ingredient forms that actually work',
    'Batch testing for purity and potency',
  ];

  stats = [
    { value: '50+', label: 'Active Ingredients' },
    { value: '1M+', label: 'Happy Customers' },
    { value: '4.8★', label: 'Average Rating' },
    { value: '0', label: 'Harmful Additives' },
  ];
}
