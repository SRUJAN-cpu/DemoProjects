import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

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
  selector: 'app-products-page',
  imports: [CommonModule],
  templateUrl: './products-page.html',
})
export class ProductsPageComponent implements OnInit {
  activeFilter = 'All';
  pageTitle = 'All Products';

  filters = [
    { label: 'All', slug: 'products' },
    { label: 'Serums', slug: 'serums' },
    { label: 'Moisturisers', slug: 'moisturisers' },
    { label: 'Sunscreen', slug: 'sunscreen' },
    { label: 'Cleansers', slug: 'cleansers' },
    { label: 'Eye Care', slug: 'eye-care' },
    { label: 'Hair Care', slug: 'hair-care' },
    { label: 'Body Care', slug: 'body-care' },
  ];

  products: Product[] = [
    { name: 'Vitamin C 10% Face Serum', category: 'Serum', concern: 'Brightening & Even Skin Tone', activeLabel: '10% Vitamin C', bgColor: '#fef3c7', price: 599, mrp: 799, discount: 25, rating: 5, reviews: 4821, isBestseller: true, tag: 'Serums' },
    { name: 'Retinal 0.025% Face Serum', category: 'Serum', concern: 'Anti-aging & Fine Lines', activeLabel: '0.025% Retinal', bgColor: '#fce7f3', price: 849, mrp: 1099, discount: 23, rating: 5, reviews: 2340, isNew: true, tag: 'Serums' },
    { name: 'Salicylic Acid 2% Face Serum', category: 'Serum', concern: 'Acne & Pores', activeLabel: '2% Salicylic Acid', bgColor: '#d1fae5', price: 499, mrp: 699, discount: 29, rating: 4, reviews: 6102, isBestseller: true, tag: 'Serums' },
    { name: 'Niacinamide 10% Face Serum', category: 'Serum', concern: 'Pore Minimising & Oil Control', activeLabel: '10% Niacinamide', bgColor: '#e0e7ff', price: 449, mrp: 649, discount: 31, rating: 5, reviews: 9872, isBestseller: true, tag: 'Serums' },
    { name: 'Hyaluronic Acid 2% + B5', category: 'Serum', concern: 'Deep Hydration', activeLabel: '2% HA + B5', bgColor: '#ede9fe', price: 549, mrp: 749, discount: 27, rating: 5, reviews: 5430, isBestseller: true, tag: 'Serums' },
    { name: 'Alpha Arbutin 2% + HA', category: 'Serum', concern: 'Dark Spots & Pigmentation', activeLabel: '2% Alpha Arbutin', bgColor: '#fef9c3', price: 499, mrp: 699, discount: 29, rating: 4, reviews: 3210, tag: 'Serums' },
    { name: 'SPF 50 Sunscreen PA++++', category: 'Sunscreen', concern: 'Broad Spectrum UV Protection', activeLabel: 'SPF 50 PA++++', bgColor: '#fff7ed', price: 449, mrp: 599, discount: 25, rating: 4, reviews: 3201, tag: 'Sunscreen' },
    { name: 'SPF 30 Mineral Sunscreen', category: 'Sunscreen', concern: 'Sensitive Skin UV Protection', activeLabel: 'SPF 30 Mineral', bgColor: '#f0fdf4', price: 399, mrp: 549, discount: 27, rating: 4, reviews: 1540, isNew: true, tag: 'Sunscreen' },
    { name: 'Moisturiser SPF 25 PA+++', category: 'Moisturiser', concern: 'Hydration & Sun Protection', activeLabel: 'SPF 25 PA+++', bgColor: '#f0fdf4', price: 549, mrp: 749, discount: 27, rating: 4, reviews: 1890, tag: 'Moisturisers' },
    { name: 'Multi-Peptide + HA Serum', category: 'Moisturiser', concern: 'Firming & Anti-aging', activeLabel: 'Multi-Peptide', bgColor: '#fdf4ff', price: 899, mrp: 1199, discount: 25, rating: 5, reviews: 2109, isNew: true, tag: 'Moisturisers' },
    { name: 'Squalane Moisturiser', category: 'Moisturiser', concern: 'Dry & Dehydrated Skin', activeLabel: '100% Squalane', bgColor: '#ecfdf5', price: 649, mrp: 849, discount: 24, rating: 5, reviews: 1780, tag: 'Moisturisers' },
    { name: 'AHA 30% + BHA 2% Peeling Solution', category: 'Cleanser', concern: 'Exfoliation & Radiance', activeLabel: 'AHA 30% BHA 2%', bgColor: '#fef2f2', price: 699, mrp: 949, discount: 26, rating: 4, reviews: 4310, isBestseller: true, tag: 'Cleansers' },
    { name: 'Salicylic Acid 2% Cleanser', category: 'Cleanser', concern: 'Acne & Oily Skin', activeLabel: '2% Salicylic', bgColor: '#d1fae5', price: 399, mrp: 549, discount: 27, rating: 4, reviews: 2870, tag: 'Cleansers' },
    { name: 'Caffeine Solution 5% + EGCG', category: 'Eye Care', concern: 'Puffiness & Dark Circles', activeLabel: '5% Caffeine', bgColor: '#fef3c7', price: 549, mrp: 749, discount: 27, rating: 4, reviews: 2340, isBestseller: true, tag: 'Eye Care' },
    { name: 'Retinol 0.2% Eye Cream', category: 'Eye Care', concern: 'Fine Lines Around Eyes', activeLabel: '0.2% Retinol', bgColor: '#ede9fe', price: 749, mrp: 999, discount: 25, rating: 5, reviews: 1210, isNew: true, tag: 'Eye Care' },
    { name: '2% Salicylic Acid Scalp Serum', category: 'Hair Care', concern: 'Dandruff & Scalp Health', activeLabel: '2% Salicylic', bgColor: '#fef9c3', price: 649, mrp: 849, discount: 24, rating: 5, reviews: 2100, tag: 'Hair Care' },
    { name: 'Multi-Peptide Hair Serum', category: 'Hair Care', concern: 'Hair Thinning & Density', activeLabel: 'Multi-Peptide', bgColor: '#e0e7ff', price: 849, mrp: 1099, discount: 23, rating: 5, reviews: 1890, isBestseller: true, tag: 'Hair Care' },
    { name: 'Body Brightening Lotion', category: 'Body Care', concern: 'Uneven Skin Tone', activeLabel: 'Alpha Arbutin 2%', bgColor: '#fce7f3', price: 549, mrp: 749, discount: 27, rating: 4, reviews: 1340, isNew: true, tag: 'Body Care' },
  ];

  constructor(private router: Router, private route: ActivatedRoute) {}

  ngOnInit() {
    const slug = this.router.url.replace('/', '');
    const match = this.filters.find(f => f.slug === slug);
    if (match) {
      this.activeFilter = match.label;
      this.pageTitle = match.label === 'All' ? 'All Products' : match.label;
    }
  }

  setFilter(filter: { label: string; slug: string }) {
    this.activeFilter = filter.label;
    this.pageTitle = filter.label === 'All' ? 'All Products' : filter.label;
    this.router.navigate(['/' + filter.slug]);
  }

  filteredProducts(): Product[] {
    if (this.activeFilter === 'All') return this.products;
    return this.products.filter(p => p.tag === this.activeFilter);
  }
}
