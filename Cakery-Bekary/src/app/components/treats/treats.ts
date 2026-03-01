import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface Treat {
  name: string; subtitle: string; emoji: string;
  bg: string; badge?: string; badgeColor: string; badgeTextColor: string;
  price: number; rating: number; reviews: number; tag: string;
}

@Component({
  selector: 'app-treats',
  imports: [CommonModule, RouterLink],
  templateUrl: './treats.html',
})
export class TreatsComponent {
  activeTab = 'All';
  tabs = ['All', 'Cakes', 'Cupcakes', 'Cookies', 'Pastries', 'Seasonal'];

  treats: Treat[] = [
    { name: 'Rainbow Dream Cake', subtitle: '6-layer funfetti sponge', emoji: '🌈', bg: 'from-pink-100 to-lemon/30', badge: 'Bestseller', badgeColor: 'bg-pink', badgeTextColor: 'text-white', price: 1299, rating: 5, reviews: 842, tag: 'Cakes' },
    { name: 'Choco Lava Cake', subtitle: 'Molten dark chocolate centre', emoji: '🍫', bg: 'from-amber-100 to-orange-100', badge: 'Fan Fav', badgeColor: 'bg-caramel', badgeTextColor: 'text-choco-dark', price: 899, rating: 5, reviews: 1203, tag: 'Cakes' },
    { name: 'Strawberry Shortcake', subtitle: 'Fresh berries & cream', emoji: '🍓', bg: 'from-red-50 to-pink-100', badge: 'New', badgeColor: 'bg-mint', badgeTextColor: 'text-choco-dark', price: 949, rating: 4, reviews: 431, tag: 'Cakes' },
    { name: 'Unicorn Cupcakes', subtitle: 'Vanilla & rainbow frosting', emoji: '🦄', bg: 'from-purple-100 to-pink-100', badge: 'Kids Love!', badgeColor: 'bg-berry', badgeTextColor: 'text-white', price: 120, rating: 5, reviews: 2190, tag: 'Cupcakes' },
    { name: 'Red Velvet Cupcakes', subtitle: 'Cream cheese frosting', emoji: '❤️', bg: 'from-red-100 to-pink-50', badgeColor: 'bg-pink', badgeTextColor: 'text-white', price: 110, rating: 5, reviews: 987, tag: 'Cupcakes' },
    { name: 'Choco Sprinkle Cookies', subtitle: 'Double choco chip delight', emoji: '🍪', bg: 'from-amber-100 to-yellow-50', badge: 'Crispy!', badgeColor: 'bg-caramel', badgeTextColor: 'text-choco-dark', price: 80, rating: 4, reviews: 654, tag: 'Cookies' },
    { name: 'Butter Almond Cookies', subtitle: 'Melt-in-mouth shortbread', emoji: '🌾', bg: 'from-cream to-caramel/20', badgeColor: 'bg-choco', badgeTextColor: 'text-white', price: 90, rating: 5, reviews: 320, tag: 'Cookies' },
    { name: 'Mango Mousse Tart', subtitle: 'Alphonso mango & pastry cream', emoji: '🥭', bg: 'from-yellow-100 to-orange-50', badge: 'Summer Fav', badgeColor: 'bg-caramel', badgeTextColor: 'text-choco-dark', price: 250, rating: 5, reviews: 578, tag: 'Pastries' },
    { name: 'Seasonal Yule Log', subtitle: 'Festive chocolate roll cake', emoji: '🎄', bg: 'from-green-100 to-emerald-50', badge: 'Limited!', badgeColor: 'bg-mint', badgeTextColor: 'text-choco-dark', price: 1150, rating: 5, reviews: 189, tag: 'Seasonal' },
  ];

  get filtered() {
    return this.activeTab === 'All' ? this.treats : this.treats.filter(t => t.tag === this.activeTab);
  }
}
