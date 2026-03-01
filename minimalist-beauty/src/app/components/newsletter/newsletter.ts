import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-newsletter',
  imports: [CommonModule, FormsModule],
  templateUrl: './newsletter.html',
  styleUrl: './newsletter.css'
})
export class NewsletterComponent {
  email = '';
  subscribed = false;

  reviews = [
    {
      text: 'The Niacinamide serum genuinely reduced my pores within 3 weeks. I was skeptical but the results speak for themselves.',
      name: 'Priya S.',
      initials: 'PS',
      product: 'Niacinamide 10%',
    },
    {
      text: 'Finally a brand that doesn\'t over-promise. The Vitamin C serum brightened my complexion noticeably in under a month.',
      name: 'Arjun M.',
      initials: 'AM',
      product: 'Vitamin C 10%',
    },
    {
      text: 'The price point is unbelievable for this quality. I\'ve switched my entire routine to Minimalist.',
      name: 'Kavya R.',
      initials: 'KR',
      product: 'Full Routine',
    },
  ];

  subscribe(e: Event) {
    e.preventDefault();
    if (this.email) {
      this.subscribed = true;
      this.email = '';
    }
  }
}
