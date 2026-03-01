import { Routes } from '@angular/router';
import { HomeComponent }    from './pages/home/home';
import { MenuComponent }    from './pages/menu/menu';
import { AboutComponent }   from './pages/about/about';
import { GalleryComponent } from './pages/gallery/gallery';
import { OrderComponent }   from './pages/order/order';
import { ContactComponent } from './pages/contact/contact';

export const routes: Routes = [
  { path: '',        component: HomeComponent },
  { path: 'menu',    component: MenuComponent },
  { path: 'about',   component: AboutComponent },
  { path: 'gallery', component: GalleryComponent },
  { path: 'order',   component: OrderComponent },
  { path: 'contact', component: ContactComponent },
  { path: '**',      redirectTo: '' },
];
