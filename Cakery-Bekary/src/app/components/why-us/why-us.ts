import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-why-us',
  imports: [CommonModule],
  templateUrl: './why-us.html',
})
export class WhyUsComponent {
  reasons = [
    { emoji: '🌾', title: 'Fresh Every Day', desc: 'All baked goods are made fresh each morning. We never stock day-old items — if it isn\'t fresh, it isn\'t Cakery Bekary!', color: 'bg-pink-50 border-pink-200' },
    { emoji: '💝', title: 'Made with Love', desc: 'Every recipe has been perfected over 15+ years. We pour heart and soul into each bite, because you deserve nothing less.', color: 'bg-caramel/20 border-caramel/40' },
    { emoji: '🌿', title: 'Natural Ingredients', desc: 'No artificial colours or flavours here. We use real butter, farm-fresh eggs, and the finest quality ingredients only.', color: 'bg-mint/20 border-mint/40' },
    { emoji: '🎂', title: 'Custom Cakes', desc: 'Got a special occasion? We create fully customised cakes for birthdays, weddings, and every celebration in between!', color: 'bg-berry/10 border-berry/30' },
    { emoji: '🚚', title: 'Same-Day Delivery', desc: 'Order before noon for same-day delivery in the city. Nothing says love like a freshly baked surprise at the door!', color: 'bg-lemon/20 border-lemon/40' },
    { emoji: '👨‍👩‍👧‍👦', title: 'For Every Age', desc: 'Whether it\'s a toddler\'s first birthday cake or a retirement party dessert — we have the perfect sweet for everyone.', color: 'bg-pink-50 border-pink-200' },
  ];

  stats = [
    { value: '15+', label: 'Years Baking', emoji: '👨‍🍳' },
    { value: '50K+', label: 'Happy Customers', emoji: '😊' },
    { value: '200+', label: 'Recipes', emoji: '📖' },
    { value: '4.9★', label: 'Average Rating', emoji: '⭐' },
  ];
}
