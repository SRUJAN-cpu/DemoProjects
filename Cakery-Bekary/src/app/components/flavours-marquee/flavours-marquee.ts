import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-flavours-marquee',
  imports: [CommonModule],
  templateUrl: './flavours-marquee.html',
  styleUrl: './flavours-marquee.css'
})
export class FlavoursMarqueeComponent {
  items = [
    { label: 'Strawberry Dream', emoji: '🍓' },
    { label: 'Choco Fudge',      emoji: '🍫' },
    { label: 'Lemon Zest',       emoji: '🍋' },
    { label: 'Blueberry Bliss',  emoji: '🫐' },
    { label: 'Red Velvet',       emoji: '❤️' },
    { label: 'Vanilla Cloud',    emoji: '☁️' },
    { label: 'Mango Tango',      emoji: '🥭' },
    { label: 'Pistachio Rose',   emoji: '🌹' },
    { label: 'Caramel Swirl',    emoji: '🍮' },
    { label: 'Rainbow Funfetti', emoji: '🌈' },
  ];
}
