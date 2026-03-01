import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
})
export class ContactComponent {
  form = { name: '', email: '', subject: '', message: '' };
  sent = false;

  info = [
    { emoji: '📍', label: 'Address', value: '42, Baker Street, MG Road, Bengaluru – 560001' },
    { emoji: '📞', label: 'Call Us', value: '+91 98765 43210' },
    { emoji: '📧', label: 'Email', value: 'hello@cakerybekary.com' },
    { emoji: '🕐', label: 'Hours', value: 'Mon–Sat: 7am–9pm | Sun: 8am–6pm' },
  ];

  submit(e: Event) {
    e.preventDefault();
    this.sent = true;
  }
}
