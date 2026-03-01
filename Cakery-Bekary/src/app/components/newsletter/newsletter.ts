import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-newsletter',
  imports: [CommonModule, FormsModule],
  templateUrl: './newsletter.html',
})
export class NewsletterComponent {
  email = '';
  subscribed = false;

  perks = ['🎂 Birthday surprise discount', '🎉 Early access to seasonal specials', '📖 Exclusive recipes & baking tips', '💌 Members-only offers'];

  subscribe(e: Event) {
    e.preventDefault();
    if (this.email) { this.subscribed = true; this.email = ''; }
  }
}
