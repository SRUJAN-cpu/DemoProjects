import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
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
  imports: [FormsModule, CommonModule,HttpClientModule],
  templateUrl: './reservation.component.html',
  
})
export class ReservationComponent {
  submitted = signal(false);
  loading   = signal(false);
  minDate   = new Date().toISOString().split('T')[0];
  private http = inject(HttpClient);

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

  // onSubmit() {
  //   this.loading.set(true);
  //   const payload = { ...this.form };

  //   this.http.post<{ ok?: boolean; id?: string }>('http://localhost:3001/api/reservations', payload)
  //     .subscribe({
  //       next: (res) => {
  //         this.loading.set(false);
  //         this.submitted.set(true);
  //         // optionally show a message with res.id
  //       },
  //       error: (err) => {
  //         this.loading.set(false);
  //         console.error('Reservation API error', err);
  //         // show UI error to user
  //         alert('Failed to create reservation. Please try again later.');
  //       }
  //     });
  // }
    async onSubmit() {
    // client-side validation first
    if (!this.form.name || !this.form.phone || !this.form.date || !this.form.time) {
      alert('Please fill required fields');
      return;
    }

    this.loading.set(true);

    // build payload you want Zapier to receive
    const payload = {
  name: this.form.name,
  phone: this.form.phone,
  date: this.form.date,
  time: this.form.time,
  guests: this.form.guests || '1',
  occasion: this.form.occasion,      // Add this
  seating: this.form.seating,         // Add this
  email: this.form.email,             // Add this
  requests: this.form.requests || '', // Change from 'notes' to 'requests'
  clientTs: new Date().toISOString()
};

    try {
        // send to backend which will persist and call Zapier/Twilio server-side
        await this.http.post<{ ok?: boolean; id?: string }>('/api/reservations', payload).toPromise();

        // mark submitted on success
        this.submitted.set(true);
        this.resetForm();
    } catch (err) {
  console.error('Reservation submit failed', err);
  alert('Failed to send reservation. Please try again later.');
    } finally {
      this.loading.set(false);
    }
  }
   resetForm() {
    this.submitted.set(false);
    this.form = {
      name: '', email: '', phone: '', date: '', time: '',
      guests: '2', occasion: '', seating: '', requests: '',
    };
  }
}

 

