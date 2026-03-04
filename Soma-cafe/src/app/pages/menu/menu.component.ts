import {
  Component,
  signal,
  AfterViewInit,
  Inject,
  PLATFORM_ID,
  effect,
} from "@angular/core";
import { isPlatformBrowser, CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";

interface MenuItem {
  name: string;
  desc: string;
  price: string;
  tags?: string[];
  isNew?: boolean;
  isVeg?: boolean;
}

interface MenuSection {
  category: string;
  icon: string;
  items: MenuItem[];
}

@Component({
  selector: "app-menu",
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: "./menu.component.html",
})
export class MenuComponent implements AfterViewInit {
  constructor(@Inject(PLATFORM_ID) private platformId: object) {
    // Re-run observer setup whenever the filtered menu changes
    effect(() => {
      this.activeCategory(); // Depend on this signal
      // Defer to next tick to ensure DOM is updated
      setTimeout(() => {
        this.setupObserver();
        this.setupScrollObserver();
      }, 0);
    });
  }

  activeCategory = signal("all");
  visibleSection = signal("all");

  categories = [
    { key: "all", label: "Full Menu" },
    { key: "brunch", label: "All-Day Brunch" },
    { key: "mains", label: "Mains" },
    { key: "pasta", label: "Pasta & Risotto" },
    { key: "soups", label: "Soups & Salads" },
    { key: "desserts", label: "Desserts" },
    { key: "drinks", label: "Drinks" },
  ];

  menuData: (MenuSection & { key: string })[] = [
    {
      key: "brunch",
      category: "All-Day Brunch",
      icon: "🍳",
      items: [
        {
          name: "Eggs Benedict",
          desc: "Poached eggs, Canadian bacon, hollandaise sauce on toasted brioche with herb salad",
          price: "₹ 350",
          isVeg: false,
          tags: ["Brunch Classic"],
        },
        {
          name: "Avocado Toast",
          desc: "Sourdough, smashed avocado, cherry tomatoes, microgreens & lemon zest",
          price: "₹ 290",
          isVeg: true,
          tags: ["Vegan-Friendly"],
        },
        {
          name: "French Toast",
          desc: "Thick brioche, cinnamon custard, maple syrup, fresh berries & mascarpone",
          price: "₹ 280",
          isVeg: true,
        },
        {
          name: "Full English Breakfast",
          desc: "Two eggs (any style), pork sausages, grilled tomato, mushrooms, baked beans & toast",
          price: "₹ 420",
          isVeg: false,
        },
        {
          name: "Shakshuka",
          desc: "Spiced tomato sauce, poached eggs, feta, olives & crusty sourdough",
          price: "₹ 320",
          isVeg: true,
          tags: ["Spicy", "Chef's Pick"],
        },
        {
          name: "Granola Bowl",
          desc: "House granola, Greek yoghurt, seasonal fruit, honey & toasted almonds",
          price: "₹ 220",
          isVeg: true,
          tags: ["Light", "Vegan Option"],
        },
      ],
    },
    {
      key: "mains",
      category: "Mains",
      icon: "🍽",
      items: [
        {
          name: "Herb Crusted Chicken",
          desc: "Free-range chicken breast, rosemary & thyme crust, roasted vegetables & creamy mash",
          price: "₹ 520",
          isVeg: false,
          tags: ["Chef's Pick"],
        },
        {
          name: "Pan-Seared Salmon",
          desc: "Atlantic salmon fillet, lemon beurre blanc, asparagus, capers & new potatoes",
          price: "₹ 580",
          isVeg: false,
        },
        {
          name: "Vegetable Wellington",
          desc: "Mushroom & spinach duxelles wrapped in golden puff pastry with red wine jus",
          price: "₹ 420",
          isVeg: true,
          tags: ["Vegetarian"],
        },
        {
          name: "Beef Stroganoff",
          desc: "Tender beef strips, creamy mushroom sauce, sour cream & buttered egg noodles",
          price: "₹ 560",
          isVeg: false,
        },
        {
          name: "Quiche Lorraine",
          desc: "Classic French tart with smoked bacon, emmental & a crisp salad",
          price: "₹ 380",
          isVeg: false,
        },
        {
          name: "Ratatouille Gratin",
          desc: "Provençal vegetable stew, layered gratin style with herbed breadcrumbs & gruyère",
          price: "₹ 360",
          isVeg: true,
          tags: ["New", "Vegan Option"],
        },
      ],
    },
    {
      key: "pasta",
      category: "Pasta & Risotto",
      icon: "🍝",
      items: [
        {
          name: "Mushroom Truffle Risotto",
          desc: "Arborio rice, wild mushroom medley, truffle oil, parmesan & fresh thyme",
          price: "₹ 420",
          isVeg: true,
          tags: ["Bestseller", "Chef's Pick"],
        },
        {
          name: "Pesto Spaghetti",
          desc: "Fresh basil pesto, cherry tomatoes, pine nuts, parmesan & extra-virgin olive oil",
          price: "₹ 360",
          isVeg: true,
        },
        {
          name: "Cacio e Pepe",
          desc: "Spaghetti, pecorino romano, black pepper — simple, perfect",
          price: "₹ 340",
          isVeg: true,
          tags: ["Roman Classic"],
        },
        {
          name: "Prawn Linguine",
          desc: "Tiger prawns, white wine, cherry tomatoes, garlic, chilli & parsley",
          price: "₹ 480",
          isVeg: false,
        },
        {
          name: "Carbonara",
          desc: "Spaghetti, pancetta, egg yolk sauce, pecorino & coarse black pepper",
          price: "₹ 390",
          isVeg: false,
          tags: ["Bestseller"],
        },
        {
          name: "Spinach & Ricotta Cannelloni",
          desc: "Stuffed pasta tubes in tomato-basil sauce topped with béchamel & mozzarella",
          price: "₹ 370",
          isVeg: true,
        },
      ],
    },
    {
      key: "soups",
      category: "Soups & Salads",
      icon: "🥗",
      items: [
        {
          name: "French Onion Soup",
          desc: "Caramelised onion broth, gruyère croûton, finished under the broiler",
          price: "₹ 280",
          isVeg: true,
        },
        {
          name: "Tomato Bisque",
          desc: "Roasted vine tomatoes, basil cream & sourdough croutons",
          price: "₹ 240",
          isVeg: true,
          tags: ["Vegan Option"],
        },
        {
          name: "Caesar Salad",
          desc: "Cos lettuce, house caesar dressing, parmesan shavings, anchovies & croutons",
          price: "₹ 290",
          isVeg: false,
        },
        {
          name: "Niçoise Salad",
          desc: "Tuna, boiled egg, green beans, olives, capers, tomatoes & Dijon vinaigrette",
          price: "₹ 340",
          isVeg: false,
        },
        {
          name: "Caprese",
          desc: "Buffalo mozzarella, heirloom tomatoes, basil oil & balsamic reduction",
          price: "₹ 310",
          isVeg: true,
          tags: ["Light"],
        },
        {
          name: "Soup of the Day",
          desc: "Ask your server for today's seasonal creation",
          price: "₹ 200",
          isVeg: true,
        },
      ],
    },
    {
      key: "desserts",
      category: "Desserts",
      icon: "🍮",
      items: [
        {
          name: "Book Nook Brownie",
          desc: "Warm dark chocolate brownie, vanilla gelato, salted caramel & candied walnuts",
          price: "₹ 220",
          isVeg: true,
          tags: ["House Signature"],
        },
        {
          name: "Crème Brûlée",
          desc: "Classic vanilla custard with a golden caramelised sugar crust",
          price: "₹ 240",
          isVeg: true,
          tags: ["Bestseller"],
        },
        {
          name: "Tiramisu",
          desc: "Espresso-soaked ladyfingers, mascarpone cream, dusted with Valrhona cocoa",
          price: "₹ 260",
          isVeg: true,
        },
        {
          name: "Lemon Posset",
          desc: "Velvety lemon cream set in a glass, served with shortbread & candied zest",
          price: "₹ 210",
          isVeg: true,
          tags: ["New"],
        },
        {
          name: "Cheese Board",
          desc: "Selection of three European cheeses, crackers, fruit chutney & honey",
          price: "₹ 380",
          isVeg: true,
        },
        {
          name: "Profiteroles",
          desc: "Choux pastry filled with vanilla cream, drizzled with warm dark chocolate",
          price: "₹ 250",
          isVeg: true,
        },
      ],
    },
    {
      key: "drinks",
      category: "Drinks",
      icon: "☕",
      items: [
        {
          name: "Filter Coffee",
          desc: "South Indian peaberry blend, decoction-brewed, served with warm milk",
          price: "₹ 80",
          isVeg: true,
          tags: ["House Favourite"],
        },
        {
          name: "Flat White",
          desc: "Double espresso with microfoam whole milk — smooth & strong",
          price: "₹ 140",
          isVeg: true,
        },
        {
          name: "Matcha Latte",
          desc: "Ceremonial grade matcha, steamed oat milk, a touch of honey",
          price: "₹ 180",
          isVeg: true,
        },
        {
          name: "Cold Brew",
          desc: "18-hour steep, served over ice — rich & mellow",
          price: "₹ 160",
          isVeg: true,
          tags: ["New"],
        },
        {
          name: "House Lemonade",
          desc: "Freshly pressed Meyer lemons, sparkling water & garden mint",
          price: "₹ 120",
          isVeg: true,
        },
        {
          name: "Hot Chocolate",
          desc: "Valrhona cocoa, steamed whole milk, topped with whipped cream",
          price: "₹ 150",
          isVeg: true,
        },
        {
          name: "Sparkling Water",
          desc: "San Pellegrino or still, 750 ml",
          price: "₹ 90",
          isVeg: true,
        },
        {
          name: "Seasonal Smoothie",
          desc: "Ask your server for today's blend",
          price: "₹ 180",
          isVeg: true,
        },
      ],
    },
  ];

  get filteredMenu() {
    const key = this.activeCategory();
    return key === "all"
      ? this.menuData
      : this.menuData.filter((s) => s.key === key);
  }

  setCategory(key: string) {
    this.activeCategory.set(key);
    // Scroll to the menu sections after filtering
    setTimeout(() => {
      if (isPlatformBrowser(this.platformId)) {
        const firstSection = document.querySelector("[data-section-key]");
        if (firstSection) {
          const yOffset = -200; // Offset to account for sticky nav and ensure heading is fully visible
          const y =
            (firstSection as HTMLElement).getBoundingClientRect().top +
            window.scrollY +
            yOffset;
          window.scrollTo({ top: y, behavior: "smooth" });
        }
      }
    }, 100);
  }

  private setupObserver() {
    if (isPlatformBrowser(this.platformId)) {
      const observer = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) e.target.classList.add("visible");
          }),
        { threshold: 0.08 },
      );
      document
        .querySelectorAll(".reveal")
        .forEach((el) => observer.observe(el));
    }
  }

  private setupScrollObserver() {
    if (isPlatformBrowser(this.platformId)) {
      const scrollObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const sectionKey = entry.target.getAttribute("data-section-key");
              if (sectionKey) {
                this.visibleSection.set(sectionKey);
              }
            }
          });
        },
        { threshold: 0.3 },
      );

      document
        .querySelectorAll("[data-section-key]")
        .forEach((el) => scrollObserver.observe(el));
    }
  }

  ngAfterViewInit() {
    this.setupObserver();
    this.setupScrollObserver();
  }
}
