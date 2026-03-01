import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-testimonials',
  imports: [CommonModule],
  templateUrl: './testimonials.html',
})
export class TestimonialsComponent {
  reviews = [
    { name: 'Sneha & Family', initials: '👩‍👧', age: 'Parent', rating: 5, product: 'Unicorn Birthday Cake', text: 'My daughter turned 7 and was absolutely OBSESSED with her unicorn cake! The whole family kept sneaking slices all night. Best birthday ever!' },
    { name: 'Grandma Lakshmi', initials: '👵', age: 'Elder', rating: 5, product: 'Butter Almond Cookies', text: 'These cookies remind me of what I used to bake in my own kitchen. Soft, buttery, and not too sweet — exactly how a good cookie should be. I order every week!' },
    { name: 'Arjun, Age 10', initials: '👦', age: 'Kid', rating: 5, product: 'Choco Sprinkle Cookies', text: 'THESE ARE THE BEST COOKIES IN THE WHOLE WORLD! Mom lets me pick one treat after school and I always pick these!!! 🍪🍪🍪' },
    { name: 'Riya & Rohit', initials: '💑', age: 'Couple', rating: 5, product: 'Wedding Tier Cake', text: 'Our 3-tier wedding cake was absolute perfection. Guests are still asking where we ordered it from. Worth every rupee and more.' },
    { name: 'Priya Sharma', initials: '👩', age: 'Corporate Client', rating: 5, product: 'Office Celebration Box', text: 'Ordered 50 cupcakes for our team celebration. All delivered fresh, beautifully packed, and gone within 20 minutes. Will definitely order again!' },
    { name: 'Karthik, Age 6', initials: '🧒', age: 'Tiny Customer', rating: 5, product: 'Rainbow Dream Cake', text: 'It had ALL THE COLOURS! And it had sprinkles on the inside!!! I ate two pieces! Mama said just one but then she ate one too hehe 🌈' },
  ];

  ageColors: Record<string, string> = {
    'Kid': 'bg-lemon/30 text-choco-dark',
    'Tiny Customer': 'bg-pink-100 text-pink-600',
    'Parent': 'bg-mint/20 text-mint-dark',
    'Elder': 'bg-caramel/20 text-choco',
    'Couple': 'bg-berry/10 text-berry',
    'Corporate Client': 'bg-blue-100 text-blue-700',
  };
}
