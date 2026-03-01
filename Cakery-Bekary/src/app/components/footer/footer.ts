import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [CommonModule, RouterLink],
  templateUrl: './footer.html',
})
export class FooterComponent {
  links = [
    { title: 'Shop', items: [
      { label: 'All Menu', url: '/menu' },
      { label: 'Custom Cakes', url: '/order' },
      { label: 'Seasonal Specials', url: '/menu' },
      { label: 'Corporate Orders', url: '/contact' },
    ]},
    { title: 'Learn', items: [
      { label: 'Our Story', url: '/about' },
      { label: 'Gallery', url: '/gallery' },
      { label: 'Blog & Recipes', url: '/about' },
      { label: 'FAQ', url: '/contact' },
    ]},
    { title: 'Support', items: [
      { label: 'Track Order', url: '/contact' },
      { label: 'Delivery Info', url: '/contact' },
      { label: 'Returns Policy', url: '/contact' },
      { label: 'Contact Us', url: '/contact' },
    ]},
  ];

  socials = [
    { icon: '📘', label: 'Facebook',  url: '#' },
    { icon: '📸', label: 'Instagram', url: '#' },
    { icon: '▶️', label: 'YouTube',   url: '#' },
  ];
}
