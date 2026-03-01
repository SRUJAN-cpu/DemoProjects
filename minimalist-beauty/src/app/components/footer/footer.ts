import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [CommonModule, RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class FooterComponent {
  socials = [
    { icon: 'f', url: 'https://facebook.com' },
    { icon: 'ig', url: 'https://instagram.com' },
    { icon: 'yt', url: 'https://youtube.com' },
    { icon: 'tw', url: 'https://twitter.com' },
  ];

  footerCols = [
    {
      title: 'Shop',
      links: [
        { label: 'All Products', url: '/products' },
        { label: 'Serums', url: '/serums' },
        { label: 'Moisturisers', url: '/moisturisers' },
        { label: 'Sunscreen', url: '/sunscreen' },
        { label: 'Hair Care', url: '/hair-care' },
        { label: 'Body Care', url: '/body-care' },
      ],
    },
    {
      title: 'Learn',
      links: [
        { label: 'Ingredients Glossary', url: '/ingredients' },
        { label: 'Skincare Guides', url: '/guides' },
        { label: 'Routine Builder', url: '/routine' },
        { label: 'Blog', url: '/blog' },
        { label: 'FAQ', url: '/faq' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', url: '/about' },
        { label: 'Sustainability', url: '/sustainability' },
        { label: 'Careers', url: '/careers' },
        { label: 'Press', url: '/press' },
        { label: 'Contact Us', url: '/contact' },
      ],
    },
    {
      title: 'Support',
      links: [
        { label: 'Track Order', url: '/track' },
        { label: 'Returns & Refunds', url: '/returns' },
        { label: 'Shipping Policy', url: '/shipping' },
        { label: 'Loyalty Program', url: '/loyalty' },
        { label: 'Bulk Orders', url: '/bulk' },
      ],
    },
  ];

  certBadges = [
    'Cruelty Free',
    'Dermatologist Tested',
    'No Parabens',
    'Vegan Formulas',
    'Made in India',
  ];

  paymentMethods = ['Visa', 'MC', 'UPI', 'COD', 'EMI'];
}
