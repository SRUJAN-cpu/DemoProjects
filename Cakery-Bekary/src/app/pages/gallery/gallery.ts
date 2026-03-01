import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gallery',
  imports: [CommonModule],
  templateUrl: './gallery.html',
})
export class GalleryComponent {
  photos = [
    { emoji: '🌈', label: 'Rainbow Dream Cake', bg: 'bg-gradient-to-br from-pink-100 to-purple-100', size: 'col-span-2 row-span-2' },
    { emoji: '🧁', label: 'Unicorn Cupcakes', bg: 'bg-gradient-to-br from-purple-100 to-pink-100', size: '' },
    { emoji: '🍓', label: 'Strawberry Tower', bg: 'bg-gradient-to-br from-red-100 to-pink-100', size: '' },
    { emoji: '🍫', label: 'Choco Fudge', bg: 'bg-gradient-to-br from-amber-100 to-yellow-100', size: '' },
    { emoji: '🎄', label: 'Yule Log', bg: 'bg-gradient-to-br from-green-100 to-emerald-100', size: '' },
    { emoji: '💍', label: 'Wedding Tier', bg: 'bg-gradient-to-br from-cream to-pink-50', size: 'col-span-2' },
    { emoji: '🥭', label: 'Mango Mousse', bg: 'bg-gradient-to-br from-yellow-100 to-orange-100', size: '' },
    { emoji: '🍋', label: 'Lemon Drizzle', bg: 'bg-gradient-to-br from-lime-100 to-yellow-100', size: '' },
    { emoji: '🎂', label: 'Kids Birthday', bg: 'bg-gradient-to-br from-pink-100 to-caramel/20', size: '' },
    { emoji: '🫐', label: 'Blueberry Tart', bg: 'bg-gradient-to-br from-blue-100 to-purple-100', size: '' },
    { emoji: '🥐', label: 'Fresh Croissants', bg: 'bg-gradient-to-br from-amber-50 to-yellow-100', size: '' },
    { emoji: '❤️', label: 'Love Cake', bg: 'bg-gradient-to-br from-red-100 to-pink-100', size: '' },
  ];
}
