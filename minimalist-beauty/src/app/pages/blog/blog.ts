import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-blog',
  imports: [CommonModule],
  templateUrl: './blog.html',
})
export class BlogComponent {
  featured = {
    title: 'The Complete Guide to Vitamin C in Skincare',
    excerpt: 'Not all Vitamin C is created equal. We break down the different forms, their stability, and which concentration actually makes a difference for your skin.',
    category: 'Ingredients',
    readTime: '8 min read',
    date: 'Feb 28, 2024',
  };

  posts = [
    { title: 'Retinol vs Retinal: What\'s the Actual Difference?', excerpt: 'Both are retinoids, but one is significantly more potent. Here\'s what you need to know before adding either to your routine.', category: 'Ingredients', readTime: '6 min', date: 'Feb 20, 2024', bgColor: '#fce7f3' },
    { title: 'How to Build a Routine for Acne-Prone Skin', excerpt: 'A step-by-step guide to layering actives without irritating breakout-prone skin — with specific product recommendations.', category: 'Routine', readTime: '10 min', date: 'Feb 14, 2024', bgColor: '#d1fae5' },
    { title: 'The Truth About Niacinamide and Vitamin C Together', excerpt: 'You\'ve probably heard they cancel each other out. The science says otherwise. We set the record straight.', category: 'Science', readTime: '5 min', date: 'Feb 8, 2024', bgColor: '#e0e7ff' },
    { title: 'Sunscreen 101: PA, SPF, and What the Numbers Mean', excerpt: 'Everything you need to know about sun protection ratings so you can make an informed choice at the shelf.', category: 'Education', readTime: '7 min', date: 'Jan 30, 2024', bgColor: '#fff7ed' },
    { title: 'Is Hyaluronic Acid Actually Hydrating Your Skin?', excerpt: 'HA is everywhere, but most people apply it wrong. Here\'s how to maximise its effectiveness in humid and dry climates.', category: 'Ingredients', readTime: '5 min', date: 'Jan 22, 2024', bgColor: '#ede9fe' },
    { title: 'Scalp Health: The Overlooked Part of Your Hair Routine', excerpt: 'Healthy hair starts at the scalp. We explain the role of salicylic acid, peptides, and other actives in scalp care.', category: 'Hair Care', readTime: '6 min', date: 'Jan 15, 2024', bgColor: '#fef9c3' },
  ];

  categories = ['All', 'Ingredients', 'Routine', 'Science', 'Education', 'Hair Care'];
  activeCategory = 'All';
}
