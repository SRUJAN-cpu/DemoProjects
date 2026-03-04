import {
  Component,
  signal,
  AfterViewInit,
  Inject,
  PLATFORM_ID,
} from "@angular/core";
import { isPlatformBrowser, CommonModule } from "@angular/common";
import { DomSanitizer, SafeResourceUrl } from "@angular/platform-browser";

interface MediaItem {
  type: "photo" | "video";
  src: string;
  thumb?: string;
  caption: string;
  category: string;
  span?: string;
}

@Component({
  selector: "app-gallery",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./gallery.component.html",
})
export class GalleryComponent implements AfterViewInit {
  constructor(
    @Inject(PLATFORM_ID) private platformId: object,
    private sanitizer: DomSanitizer,
  ) {}

  activeCategory = signal("all");
  lightboxItem = signal<MediaItem | null>(null);

  categories = ["all", "ambience", "food", "events", "books"];

  allMedia: MediaItem[] = [
    // Ambience
    {
      type: "photo",
      src: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=1200&q=90&auto=format&fit=crop",
      caption: "The Reading Corner — evening light",
      category: "ambience",
      span: "col-span-2 row-span-2",
    },
    {
      type: "photo",
      src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=85&auto=format&fit=crop",
      caption: "Soma interior — golden hour",
      category: "ambience",
    },
    {
      type: "photo",
      src: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800&q=85&auto=format&fit=crop",
      caption: "Morning at Soma",
      category: "ambience",
    },
    {
      type: "photo",
      src: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=85&auto=format&fit=crop",
      caption: "Candlelit corner for two",
      category: "ambience",
    },
    {
      type: "photo",
      src: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=800&q=85&auto=format&fit=crop",
      caption: "Courtyard seating",
      category: "ambience",
    },

    // Food
    {
      type: "photo",
      src: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800&q=85&auto=format&fit=crop",
      caption: "Mushroom Risotto",
      category: "food",
      span: "col-span-2",
    },
    {
      type: "photo",
      src: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800&q=85&auto=format&fit=crop",
      caption: "Pesto Pasta — freshly tossed",
      category: "food",
    },
    {
      type: "photo",
      src: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=85&auto=format&fit=crop",
      caption: "Book Nook Brownie",
      category: "food",
    },
    {
      type: "photo",
      src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=85&auto=format&fit=crop",
      caption: "Specialty cold brew",
      category: "food",
    },
    {
      type: "photo",
      src: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=800&q=85&auto=format&fit=crop",
      caption: "Eggs Benedict — weekend brunch",
      category: "food",
    },
    {
      type: "photo",
      src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=85&auto=format&fit=crop",
      caption: "Gelato & Waffle",
      category: "food",
    },

    // Events
    {
      type: "photo",
      src: "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=1200&q=85&auto=format&fit=crop",
      caption: "Open Mic Night — February",
      category: "events",
      span: "col-span-2 row-span-2",
    },
    {
      type: "photo",
      src: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=85&auto=format&fit=crop",
      caption: "Author Talk with Shreya Nair",
      category: "events",
    },
    {
      type: "photo",
      src: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=85&auto=format&fit=crop",
      caption: "Book Club Saturday",
      category: "events",
    },
    {
      type: "photo",
      src: "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&q=85&auto=format&fit=crop",
      caption: "Birthday gathering at Soma",
      category: "events",
    },

    // Books
    {
      type: "photo",
      src: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1200&q=85&auto=format&fit=crop",
      caption: "Our curated library wall",
      category: "books",
      span: "col-span-2",
    },
    {
      type: "photo",
      src: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&q=85&auto=format&fit=crop",
      caption: "Hand-picked titles",
      category: "books",
    },
    {
      type: "photo",
      src: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&q=85&auto=format&fit=crop",
      caption: "Reading nook detail",
      category: "books",
    },
    {
      type: "photo",
      src: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&q=85&auto=format&fit=crop",
      caption: "Chapters and coffee",
      category: "books",
    },

    // Videos
    {
      type: "video",
      src: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      thumb:
        "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=800&q=80&auto=format&fit=crop",
      caption: "A Day at Soma — Reel",
      category: "ambience",
      span: "col-span-2",
    },
    {
      type: "video",
      src: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      thumb:
        "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=800&q=80&auto=format&fit=crop",
      caption: "Open Mic Night Highlights",
      category: "events",
    },
  ];

  get filtered(): MediaItem[] {
    const cat = this.activeCategory();
    return cat === "all"
      ? this.allMedia
      : this.allMedia.filter((m) => m.category === cat);
  }

  setCategory(cat: string) {
    this.activeCategory.set(cat);
  }

  openLightbox(item: MediaItem) {
    this.lightboxItem.set(item);
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = "hidden";
    }
  }

  closeLightbox() {
    this.lightboxItem.set(null);
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = "";
    }
  }

  get lbItem() {
    return this.lightboxItem();
  }

  getSafeUrl(url: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      const observer = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) e.target.classList.add("visible");
          }),
        { threshold: 0.1 },
      );
      document
        .querySelectorAll(".reveal")
        .forEach((el) => observer.observe(el));
    }
  }
}
