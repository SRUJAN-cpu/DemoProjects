import { Component } from '@angular/core';
import { HeroComponent } from '../../components/hero/hero';
import { FlavoursMarqueeComponent } from '../../components/flavours-marquee/flavours-marquee';
import { TreatsComponent } from '../../components/treats/treats';
import { WhyUsComponent } from '../../components/why-us/why-us';
import { TestimonialsComponent } from '../../components/testimonials/testimonials';
import { NewsletterComponent } from '../../components/newsletter/newsletter';

@Component({
  selector: 'app-home',
  imports: [HeroComponent, FlavoursMarqueeComponent, TreatsComponent, WhyUsComponent, TestimonialsComponent, NewsletterComponent],
  template: `
    <app-hero></app-hero>
    <app-flavours-marquee></app-flavours-marquee>
    <app-treats></app-treats>
    <app-why-us></app-why-us>
    <app-testimonials></app-testimonials>
    <app-newsletter></app-newsletter>
  `,
})
export class HomeComponent {}
