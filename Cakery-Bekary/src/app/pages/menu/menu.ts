import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface MenuItem {
  name: string; desc: string; emoji: string;
  price: number; tag: string; bg: string;
  badge?: string; isVeg: boolean;
}

@Component({
  selector: 'app-menu',
  imports: [CommonModule, RouterLink],
  templateUrl: './menu.html',
})
export class MenuComponent {
  activeCategory = 'All';
  categories = [
    { label: 'All', emoji: '🎂' },
    { label: 'Cakes', emoji: '🎂' },
    { label: 'Cupcakes', emoji: '🧁' },
    { label: 'Cookies', emoji: '🍪' },
    { label: 'Pastries', emoji: '🥐' },
    { label: 'Brownies', emoji: '🍫' },
    { label: 'Seasonal', emoji: '🌸' },
  ];

  items: MenuItem[] = [
    { name: 'Rainbow Dream Cake', desc: '6-layer funfetti with vanilla buttercream & edible glitter', emoji: '🌈', price: 1299, tag: 'Cakes', bg: 'bg-pink-50', badge: 'Bestseller', isVeg: true },
    { name: 'Choco Fudge Cake', desc: 'Dark chocolate sponge, ganache filling, and fudge frosting', emoji: '🍫', price: 1099, tag: 'Cakes', bg: 'bg-amber-50', badge: 'Fan Fav', isVeg: true },
    { name: 'Strawberry Shortcake', desc: 'Chiffon cake, fresh strawberries, and whipped cream', emoji: '🍓', price: 949, tag: 'Cakes', bg: 'bg-red-50', isVeg: true },
    { name: 'Mango Mousse Cake', desc: 'Light sponge layered with Alphonso mango mousse', emoji: '🥭', price: 1149, tag: 'Cakes', bg: 'bg-yellow-50', badge: 'Seasonal', isVeg: true },
    { name: 'Lemon Drizzle Cake', desc: 'Zesty lemon sponge with tart lemon glaze', emoji: '🍋', price: 849, tag: 'Cakes', bg: 'bg-lime-50', isVeg: true },
    { name: 'Unicorn Cupcakes (6 pcs)', desc: 'Vanilla sponge, rainbow frosting, and edible pearls', emoji: '🦄', price: 680, tag: 'Cupcakes', bg: 'bg-purple-50', badge: 'Kids Fav!', isVeg: true },
    { name: 'Red Velvet Cupcakes (6 pcs)', desc: 'Classic red velvet with cream cheese frosting', emoji: '❤️', price: 620, tag: 'Cupcakes', bg: 'bg-red-50', isVeg: true },
    { name: 'Choco Lava Cupcakes (6 pcs)', desc: 'Dark chocolate with molten fudge centre', emoji: '🌋', price: 720, tag: 'Cupcakes', bg: 'bg-amber-50', badge: 'New!', isVeg: true },
    { name: 'Choco Chip Cookies (12 pcs)', desc: 'Crispy edges, soft centre, loads of choco chips', emoji: '🍪', price: 380, tag: 'Cookies', bg: 'bg-amber-50', isVeg: true },
    { name: 'Butter Shortbread (12 pcs)', desc: 'Melt-in-mouth Scottish-style shortbread', emoji: '🌾', price: 350, tag: 'Cookies', bg: 'bg-cream', isVeg: true },
    { name: 'Jammy Dodgers (12 pcs)', desc: 'Buttery rounds with a strawberry jam heart', emoji: '💝', price: 320, tag: 'Cookies', bg: 'bg-pink-50', badge: 'Grandma\'s Fav', isVeg: true },
    { name: 'Almond Croissant', desc: 'Flaky, buttery, filled with almond frangipane', emoji: '🥐', price: 180, tag: 'Pastries', bg: 'bg-yellow-50', isVeg: true },
    { name: 'Mango Tart', desc: 'Crisp pastry shell, vanilla custard, fresh mango', emoji: '🥭', price: 250, tag: 'Pastries', bg: 'bg-orange-50', badge: 'Seasonal', isVeg: true },
    { name: 'Eclair', desc: 'Choux pastry, chantilly cream, chocolate glaze', emoji: '🍡', price: 160, tag: 'Pastries', bg: 'bg-amber-50', isVeg: true },
    { name: 'Classic Brownies (6 pcs)', desc: 'Fudgy dark chocolate brownies with walnuts', emoji: '🍫', price: 420, tag: 'Brownies', bg: 'bg-amber-50', badge: 'Rich!', isVeg: true },
    { name: 'Peanut Butter Brownies (6 pcs)', desc: 'Chocolate base with swirled peanut butter', emoji: '🥜', price: 460, tag: 'Brownies', bg: 'bg-yellow-50', isVeg: true },
    { name: 'Yule Log Cake', desc: 'Festive chocolate roll with marzipan decorations', emoji: '🎄', price: 1150, tag: 'Seasonal', bg: 'bg-green-50', badge: 'Limited!', isVeg: true },
    { name: 'Easter Spice Cake', desc: 'Cardamom & cinnamon cake with hot cross bun glaze', emoji: '🐰', price: 899, tag: 'Seasonal', bg: 'bg-pink-50', badge: 'Limited!', isVeg: true },
  ];

  get filtered() {
    return this.activeCategory === 'All' ? this.items : this.items.filter(i => i.tag === this.activeCategory);
  }
}
