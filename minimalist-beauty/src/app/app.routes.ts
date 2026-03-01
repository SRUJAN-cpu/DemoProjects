import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { ProductsPageComponent } from './pages/products-page/products-page';
import { AboutComponent } from './pages/about/about';
import { BlogComponent } from './pages/blog/blog';
import { ReviewsComponent } from './pages/reviews/reviews';

export const routes: Routes = [
  { path: '', component: HomeComponent },

  // Products & categories
  { path: 'products', component: ProductsPageComponent },
  { path: 'serums', component: ProductsPageComponent },
  { path: 'moisturisers', component: ProductsPageComponent },
  { path: 'sunscreen', component: ProductsPageComponent },
  { path: 'cleansers', component: ProductsPageComponent },
  { path: 'eye-care', component: ProductsPageComponent },
  { path: 'hair-care', component: ProductsPageComponent },
  { path: 'body-care', component: ProductsPageComponent },

  // Info pages
  { path: 'about', component: AboutComponent },
  { path: 'blog', component: BlogComponent },
  { path: 'reviews', component: ReviewsComponent },

  // Fallback
  { path: '**', redirectTo: '' },
];
