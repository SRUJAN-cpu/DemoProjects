import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule, FormsModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class NavbarComponent {
  menuOpen = false;
  cartOpen = false;
  searchOpen = false;
  searchQuery = '';
  cartCount = 0;

  leftNav = [
    { label: 'About', link: '/about' },
    { label: 'Blog', link: '/blog' },
    { label: 'Reviews', link: '/reviews' },
  ];

  categories = [
    { label: 'All Products', link: '/products' },
    { label: 'Serums', link: '/serums' },
    { label: 'Moisturisers', link: '/moisturisers' },
    { label: 'Sunscreen', link: '/sunscreen' },
    { label: 'Cleansers', link: '/cleansers' },
    { label: 'Eye Care', link: '/eye-care' },
    { label: 'Hair Care', link: '/hair-care' },
    { label: 'Body Care', link: '/body-care' },
  ];

  toggleMenu() { this.menuOpen = !this.menuOpen; }
  toggleCart() { this.cartOpen = !this.cartOpen; }
  toggleSearch() { this.searchOpen = !this.searchOpen; }
}
