import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reviews',
  imports: [CommonModule],
  templateUrl: './reviews.html',
})
export class ReviewsComponent {
  stats = [
    { value: '4.8', label: 'Average Rating', sub: 'Out of 5.0' },
    { value: '98%', label: 'Recommend Us', sub: 'To friends & family' },
    { value: '50K+', label: 'Reviews', sub: 'Verified purchases' },
  ];

  reviews = [
    { name: 'Priya S.', initials: 'PS', rating: 5, product: 'Niacinamide 10% Face Serum', date: 'Feb 2024', verified: true, text: 'I\'ve been using this for 6 weeks and my pores look visibly smaller. The texture is lightweight and doesn\'t pill under sunscreen. I\'ve tried more expensive versions and this genuinely works better.' },
    { name: 'Arjun M.', initials: 'AM', rating: 5, product: 'Vitamin C 10% Face Serum', date: 'Feb 2024', verified: true, text: 'My hyperpigmentation from old acne scars has faded significantly. Takes time but it works. The price makes it so easy to be consistent with usage — which is the key.' },
    { name: 'Kavya R.', initials: 'KR', rating: 5, product: 'SPF 50 Sunscreen PA++++', date: 'Jan 2024', verified: true, text: 'Finally a sunscreen that doesn\'t leave a white cast on my medium skin tone. Goes on clean, no stickiness. I\'ve repurchased this 4 times now.' },
    { name: 'Rohit T.', initials: 'RT', rating: 4, product: 'Salicylic Acid 2% Face Serum', date: 'Jan 2024', verified: true, text: 'Cleared my forehead bumps within 3 weeks. Did cause some initial purging but that\'s expected with SA. Now my skin is the smoothest it\'s been in years.' },
    { name: 'Meera K.', initials: 'MK', rating: 5, product: 'Retinal 0.025% Face Serum', date: 'Jan 2024', verified: true, text: 'Retinal at this price is mind-blowing. Started with twice a week and now use it every other night. My fine lines around my eyes are noticeably softer.' },
    { name: 'Sanjay P.', initials: 'SP', rating: 5, product: 'Multi-Peptide Hair Serum', date: 'Dec 2023', verified: true, text: 'I was sceptical about hair serums but this one actually reduced my shedding. Three months in and I can see baby hairs along my hairline. Genuinely impressed.' },
  ];
}
