import {
  Component,
  HostListener,
  signal,
  inject,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  scrolled   = signal(false);
  menuOpen   = signal(false);

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled.set(window.scrollY > 60);
  }

  toggleMenu() {
    this.menuOpen.update((v) => !v);
  }

  closeMenu() {
    this.menuOpen.set(false);
  }

  navLinks = [
    { label: 'Home',        path: '/'            },
    { label: 'Menu',        path: '/menu'        },
    { label: 'Gallery',     path: '/gallery'     },
    { label: 'Reservation', path: '/reservation' },
  ];
}
