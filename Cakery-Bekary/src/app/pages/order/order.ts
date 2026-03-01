import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-order',
  imports: [CommonModule, FormsModule],
  templateUrl: './order.html',
})
export class OrderComponent {
  form = { name: '', phone: '', email: '', date: '', cakeType: '', servings: '', flavour: '', message: '' };
  submitted = false;

  cakeTypes = ['Birthday Cake', 'Wedding Cake', 'Anniversary Cake', 'Baby Shower', 'Kids Party', 'Corporate Event', 'Just Because! 🎉'];
  flavours  = ['Chocolate Fudge 🍫', 'Vanilla Dream ☁️', 'Strawberry 🍓', 'Red Velvet ❤️', 'Lemon Zest 🍋', 'Mango 🥭', 'Rainbow Funfetti 🌈', 'Custom Mix ✨'];
  servings  = ['6 servings (small)', '12 servings (medium)', '20 servings (large)', '30+ servings (party size)', 'Multi-tier Wedding'];

  submit(e: Event) {
    e.preventDefault();
    this.submitted = true;
  }
}
