import { Component } from '@angular/core';
import { HeroComponent } from '../../components/hero/hero';
import { ProductsComponent } from '../../components/products/products';
import { FeaturesComponent } from '../../components/features/features';
import { NewsletterComponent } from '../../components/newsletter/newsletter';

@Component({
  selector: 'app-home',
  imports: [HeroComponent, ProductsComponent, FeaturesComponent, NewsletterComponent],
  templateUrl: './home.html',
})
export class HomeComponent {}
