import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [CommonModule, RouterLink],
  templateUrl: './about.html',
})
export class AboutComponent {
  values = [
    { title: 'Transparency', description: 'Full ingredient lists, no hiding behind "fragrance" or proprietary blends. You know exactly what you\'re applying.' },
    { title: 'Efficacy', description: 'Active ingredients at clinically proven concentrations — not trace amounts added for marketing purposes.' },
    { title: 'Affordability', description: 'We eliminate unnecessary middlemen and expensive packaging so effective skincare is accessible to everyone.' },
    { title: 'Integrity', description: 'No over-inflated claims. If we say it works, there\'s peer-reviewed research behind it.' },
  ];

  team = [
    { name: 'Dr. Priya Sharma', role: 'Chief Formulation Scientist', initials: 'PS' },
    { name: 'Arjun Mehta', role: 'Co-Founder & CEO', initials: 'AM' },
    { name: 'Dr. Kavya Rao', role: 'Dermatology Advisor', initials: 'KR' },
    { name: 'Rohan Gupta', role: 'Head of Research', initials: 'RG' },
  ];
}
