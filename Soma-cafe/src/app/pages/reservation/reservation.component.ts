import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface ReservationForm {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  occasion: string;
  seating: string;
  requests: string;
}

@Component({
  selector: 'app-reservation',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './reservation.component.html',
})
export class ReservationComponent {
  submitted = signal(false);
  loading   = signal(false);
  minDate   = new Date().toISOString().split('T')[0];

  form: ReservationForm = {
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    occasion: '',
    seating: '',
    requests: '',
  };

  timeSlots = [
    '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
    '1:00 PM',  '1:30 PM',  '2:00 PM',  '2:30 PM',
    '3:00 PM',  '3:30 PM',  '4:00 PM',  '4:30 PM',
    '5:00 PM',  '5:30 PM',  '6:00 PM',  '6:30 PM',
    '7:00 PM',  '7:30 PM',  '8:00 PM',  '8:30 PM',
    '9:00 PM',  '9:30 PM',
  ];

  occasions = [
    'Casual Dining',
    'Date / Romantic Dinner',
    'Birthday Celebration',
    'Anniversary',
    'Book Club / Reading Group',
    'Small Party (up to 20)',
    'Corporate / Business Lunch',
    'Other',
  ];

  seatingOptions = [
    { value: 'indoor', label: 'Indoor — cozy & air-conditioned' },
    { value: 'window', label: 'Window Seat — natural light & views' },
    { value: 'nook',   label: 'Reading Nook — private & intimate' },
    { value: 'any',    label: 'Surprise me!' },
  ];

  faqs = [
    { q: 'Do you accept walk-ins?', a: 'Yes! Walk-ins are welcome based on availability. Reservations are recommended for weekends and evenings.' },
    { q: 'Is there a minimum spend for reservations?', a: 'No minimum spend. We reserve for groups of 2 or more with a standard 45-minute table hold.' },
    { q: 'Can I host private events at Soma?', a: 'Absolutely. We host small private parties, book launches, and corporate lunches. Email us at hello@somacafe.in.' },
    { q: 'Do you offer vegetarian / vegan options?', a: 'Yes — our continental menu has dedicated vegetarian and several vegan-adaptable dishes.' },
    { q: 'Is there parking available?', a: 'Street parking is available near Lighthouse Hill Rd, and paid parking at Hampankatta Circle nearby.' },
  ];

  activeFaq = signal<number | null>(null);

  toggleFaq(index: number) {
    this.activeFaq.update((i) => (i === index ? null : index));
  }

  onSubmit() {
    this.loading.set(true);
    // Simulate API call
    setTimeout(() => {
      this.loading.set(false);
      this.submitted.set(true);
    }, 1500);
  }

  resetForm() {
    this.submitted.set(false);
    this.form = {
      name: '', email: '', phone: '', date: '', time: '',
      guests: '2', occasion: '', seating: '', requests: '',
    };
  }
}
