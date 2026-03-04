import {
  Component,
  OnInit,
  OnDestroy,
  signal,
  AfterViewInit,
  Inject,
  PLATFORM_ID,
} from "@angular/core";
import { isPlatformBrowser } from "@angular/common";
import { RouterLink } from "@angular/router";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-home",
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: "./home.component.html",
})
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {
  constructor(@Inject(PLATFORM_ID) private platformId: object) {}

  /* ── Hero slideshow ── */
  heroImages = [
    "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=1920&q=85&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1920&q=85&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1920&q=85&auto=format&fit=crop",
  ];
  currentHeroIndex = signal(0);
  private heroTimer: ReturnType<typeof setInterval> | null = null;

  /* ── Testimonials ── */
  testimonials = [
    {
      name: "Arjun Shenoy",
      role: "Regular",
      quote:
        "Soma is my second home. The pasta is divine and the book collection never disappoints. Perfect for a quiet afternoon.",
      avatar: "AS",
    },
    {
      name: "Meera Kamath",
      role: "Book Club Host",
      quote:
        "We host our monthly book club here and the team is so accommodating. The ambience is exactly what you need for a literary evening.",
      avatar: "MK",
    },
    {
      name: "Rahul & Priya",
      role: "Date Night Visitors",
      quote:
        "Best date spot in Mangalore hands down. The candlelit corners and continental plates — pure magic.",
      avatar: "RP",
    },
  ];
  activeTestimonial = signal(0);
  private testimonialTimer: ReturnType<typeof setInterval> | null = null;

  /* ── Menu preview items ── */
  menuHighlights = [
    {
      name: "Mushroom Risotto",
      desc: "Arborio rice, wild mushrooms, truffle oil, parmesan & fresh herbs",
      price: "₹ 420",
      tag: "Chef's Pick",
      img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&q=80&auto=format&fit=crop",
    },
    {
      name: "Eggs Benedict",
      desc: "Poached eggs, Canadian bacon, hollandaise on toasted brioche",
      price: "₹ 350",
      tag: "All-Day Brunch",
      img: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=600&q=80&auto=format&fit=crop",
    },
    {
      name: "Pesto Pasta",
      desc: "Spaghetti, fresh basil pesto, cherry tomatoes, pine nuts & parmesan",
      price: "₹ 380",
      tag: "Bestseller",
      img: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600&q=80&auto=format&fit=crop",
    },
    {
      name: "Book Nook Brownie",
      desc: "Warm dark chocolate brownie, vanilla gelato & salted caramel drizzle",
      price: "₹ 220",
      tag: "House Dessert",
      img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80&auto=format&fit=crop",
    },
  ];

  /* ── Promotions ── */
  promotions = [
    {
      badge: "Every Tuesday",
      title: "Reader's Retreat",
      desc: "Buy any book from our shelf and get a complimentary filter coffee or hot chocolate. The perfect reading starter.",
      icon: "📖",
      color: "bg-soma-wine",
    },
    {
      badge: "Sat & Sun",
      title: "Weekend Brunch Special",
      desc: "3-course continental brunch for two at ₹999. Includes juice, mains & dessert. 11 AM – 2 PM only.",
      icon: "🍳",
      color: "bg-soma-brown",
    },
    {
      badge: "Happy Hours",
      title: "Twilight Sips",
      desc: "20% off all beverages between 4 PM – 6 PM. Pair your coffee with a good chapter and good company.",
      icon: "☕",
      color: "bg-soma-espresso",
    },
    {
      badge: "8 March · Women's Day",
      title: "She Reads, She Feasts",
      desc: "Celebrating every woman who has ever lost herself in a story. All women dine with a complimentary dessert & a rose. Plus 15% off the entire bill — because every page deserves a celebration.",
      icon: "🌸",
      color: "bg-soma-wine-light",
    },
  ];

  /* ── Upcoming Events ── */
  events = [
    {
      date: { day: "15", month: "Mar" },
      title: "Open Mic Night",
      desc: "Poetry, prose & music. Bring a page, bring a song.",
      time: "7 PM – 9:30 PM",
    },
    {
      date: { day: "22", month: "Mar" },
      title: "Author Meet & Greet",
      desc: "Local author Shreya Nair discusses her debut novel.",
      time: "6 PM – 8 PM",
    },
    {
      date: { day: "29", month: "Mar" },
      title: "Book Swap Saturday",
      desc: "Bring a book, take a book. Light bites included.",
      time: "11 AM – 3 PM",
    },
  ];

  /* ── Gallery preview ── */
  galleryPreviews = [
    {
      img: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=600&q=80&auto=format&fit=crop",
      aspect: "tall",
    },
    {
      img: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80&auto=format&fit=crop",
      aspect: "square",
    },
    {
      img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80&auto=format&fit=crop",
      aspect: "square",
    },
    {
      img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80&auto=format&fit=crop",
      aspect: "tall",
    },
    {
      img: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=600&q=80&auto=format&fit=crop",
      aspect: "wide",
    },
    {
      img: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600&q=80&auto=format&fit=crop",
      aspect: "wide",
    },
  ];

  ngOnInit() {
    this.startHeroSlideshow();
    this.startTestimonialRotation();
  }

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.initScrollReveal();
    }
  }

  ngOnDestroy() {
    if (this.heroTimer) clearInterval(this.heroTimer);
    if (this.testimonialTimer) clearInterval(this.testimonialTimer);
  }

  startHeroSlideshow() {
    this.heroTimer = setInterval(() => {
      this.currentHeroIndex.update((i) => (i + 1) % this.heroImages.length);
    }, 6000);
  }

  startTestimonialRotation() {
    this.testimonialTimer = setInterval(() => {
      this.activeTestimonial.update((i) => (i + 1) % this.testimonials.length);
    }, 5000);
  }

  setTestimonial(index: number) {
    this.activeTestimonial.set(index);
  }

  get currentTestimonial() {
    return this.testimonials[this.activeTestimonial()];
  }

  scrollToEvents() {
    if (isPlatformBrowser(this.platformId)) {
      const eventsSection = document.getElementById("events");
      if (eventsSection) {
        eventsSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  initScrollReveal() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  }
}
