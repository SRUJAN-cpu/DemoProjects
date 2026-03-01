import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [CommonModule, RouterLink],
  templateUrl: './about.html',
})
export class AboutComponent {
  timeline = [
    { year: '2008', title: 'Humble Beginnings 🏠', desc: 'Aunty Meera started baking from her home kitchen, selling 12 cupcakes to neighbours.' },
    { year: '2011', title: 'First Storefront 🏪', desc: 'Opened our tiny 200 sq ft shop. Queue out the door on the very first day!' },
    { year: '2015', title: 'Family Grows 👨‍👩‍👧‍👦', desc: 'Expanded the team to 8 bakers. Started taking custom wedding cake orders.' },
    { year: '2019', title: 'Online Ordering 💻', desc: 'Launched delivery across the city. 500+ orders in the first week!' },
    { year: '2024', title: 'Still Baking with Love ❤️', desc: '15,000+ cakes, 50,000+ happy smiles, and one very flour-dusted family!' },
  ];

  team = [
    { name: 'Aunty Meera', role: 'Head Baker & Founder', emoji: '👩‍🍳', fav: 'Red Velvet Cake' },
    { name: 'Uncle Ramesh', role: 'Pastry Chef', emoji: '👨‍🍳', fav: 'Almond Croissant' },
    { name: 'Priya', role: 'Cake Decorator', emoji: '👩‍🎨', fav: 'Unicorn Cupcakes' },
    { name: 'Raju', role: 'Delivery & Smiles', emoji: '🚴', fav: 'Choco Fudge Cake' },
  ];
}
