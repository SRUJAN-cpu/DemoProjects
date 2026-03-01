import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Product {
  name: string;
  category: string;
  concern: string;
  activeLabel: string;
  bgColor: string;
  price: number;
  mrp: number;
  discount: number;
  rating: number;
  reviews: number;
  isNew?: boolean;
  isBestseller?: boolean;
  tag: string;
}

@Component({
  selector: 'app-products',
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class ProductsComponent {
  activeFilter = 'All';
  filters = ['All', 'Serums', 'Moisturisers', 'Sunscreen', 'Hair Care'];

  products: Product[] = [
    {
      name: 'Vitamin C 10% Face Serum',
      category: 'Serum',
      concern: 'Brightening & Even Skin Tone',
      activeLabel: '10% Vitamin C',
      bgColor: '#fef3c7',
      price: 599,
      mrp: 799,
      discount: 25,
      rating: 5,
      reviews: 4821,
      isBestseller: true,
      tag: 'Serums',
    },
    {
      name: 'Retinal 0.025% Face Serum',
      category: 'Serum',
      concern: 'Anti-aging & Fine Lines',
      activeLabel: '0.025% Retinal',
      bgColor: '#fce7f3',
      price: 849,
      mrp: 1099,
      discount: 23,
      rating: 5,
      reviews: 2340,
      isNew: true,
      tag: 'Serums',
    },
    {
      name: 'Salicylic Acid 2% Face Serum',
      category: 'Serum',
      concern: 'Acne & Pores',
      activeLabel: '2% Salicylic Acid',
      bgColor: '#d1fae5',
      price: 499,
      mrp: 699,
      discount: 29,
      rating: 4,
      reviews: 6102,
      isBestseller: true,
      tag: 'Serums',
    },
    {
      name: 'Niacinamide 10% Face Serum',
      category: 'Serum',
      concern: 'Pore Minimising & Oil Control',
      activeLabel: '10% Niacinamide',
      bgColor: '#e0e7ff',
      price: 449,
      mrp: 649,
      discount: 31,
      rating: 5,
      reviews: 9872,
      isBestseller: true,
      tag: 'Serums',
    },
    {
      name: 'SPF 50 Sunscreen PA++++',
      category: 'Sunscreen',
      concern: 'Broad Spectrum UV Protection',
      activeLabel: 'SPF 50 PA++++',
      bgColor: '#fff7ed',
      price: 449,
      mrp: 599,
      discount: 25,
      rating: 4,
      reviews: 3201,
      tag: 'Sunscreen',
    },
    {
      name: 'Moisturiser SPF 25 PA+++',
      category: 'Moisturiser',
      concern: 'Hydration & Sun Protection',
      activeLabel: 'SPF 25 PA+++',
      bgColor: '#f0fdf4',
      price: 549,
      mrp: 749,
      discount: 27,
      rating: 4,
      reviews: 1890,
      tag: 'Moisturisers',
    },
    {
      name: '2% Salicylic Acid Scalp Serum',
      category: 'Hair Care',
      concern: 'Dandruff & Scalp Health',
      activeLabel: '2% Salicylic',
      bgColor: '#fef9c3',
      price: 649,
      mrp: 849,
      discount: 24,
      rating: 5,
      reviews: 2100,
      tag: 'Hair Care',
    },
    {
      name: 'Hyaluronic Acid 2% + B5',
      category: 'Serum',
      concern: 'Deep Hydration',
      activeLabel: '2% HA + B5',
      bgColor: '#ede9fe',
      price: 549,
      mrp: 749,
      discount: 27,
      rating: 5,
      reviews: 5430,
      isBestseller: true,
      tag: 'Serums',
    },
  ];

  filteredProducts(): Product[] {
    if (this.activeFilter === 'All') return this.products;
    return this.products.filter(p => p.tag === this.activeFilter);
  }

  setFilter(filter: string) {
    this.activeFilter = filter;
  }
}
