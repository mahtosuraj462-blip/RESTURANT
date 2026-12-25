import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

type MenuCategory =
  | 'All'
  | 'Starters'
  | 'Main Course'
  | 'Breads & Rice'
  | 'Desserts'
  | 'Beverages';

type DietaryType = 'Vegetarian' | 'Non-Vegetarian';

interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  description: string;
  price: number;
  dietary: DietaryType;
}

interface FeaturedDish {
  src: string;
  alt: string;
  title: string;
  category: Exclude<MenuCategory, 'All'>;
  price: number;
}

const CATEGORIES: readonly MenuCategory[] = [
  'All',
  'Starters',
  'Main Course',
  'Breads & Rice',
  'Desserts',
  'Beverages',
];

const FEATURED_DISHES: readonly FeaturedDish[] = [
  {
    src: '/src/assets/images/menu_paneer_tikka_1797842117980.jpg',
    alt: 'Char-grilled saffron malai paneer tikka skewers with mint chutney drizzle and microgreens',
    title: 'Saffron Malai Paneer Tikka',
    category: 'Starters',
    price: 390,
  },
  {
    src: '/src/assets/images/menu_murgh_makhani_1797842118244.jpg',
    alt: 'Velvety murgh makhani served in a matte ivory ceramic bowl with warm butter naan',
    title: 'Murgh Makhani',
    category: 'Main Course',
    price: 520,
  },
  {
    src: '/src/assets/images/menu_saffron_rasmalai_1797842120882.jpg',
    alt: 'Saffron pistachio rasmalai garnished with dried rose petals in an ivory porcelain coupe',
    title: 'Saffron Pistachio Rasmalai',
    category: 'Desserts',
    price: 260,
  },
];

const MENU_ITEMS: readonly MenuItem[] = [
  {
    id: 'paneer-tikka',
    name: 'Saffron Malai Paneer Tikka',
    category: 'Starters',
    description:
      'House-made cottage cheese steeped in saffron cream and cardamom, finished over charcoal with mint emulsion.',
    price: 390,
    dietary: 'Vegetarian',
  },
  {
    id: 'galouti-kebab',
    name: 'Smoky Galouti Kebab',
    category: 'Starters',
    description:
      'Slow-minced spiced lamb patties seared in clarified butter, served over warm saffron ulte tawe ka paratha.',
    price: 490,
    dietary: 'Non-Vegetarian',
  },
  {
    id: 'lotus-stem',
    name: 'Crispy Lotus Stem & Honey Chilli',
    category: 'Starters',
    description:
      'Crisp sliced kamal kakdi glazed with toasted sesame, Kashmiri chilli, and wild forest honey.',
    price: 360,
    dietary: 'Vegetarian',
  },
  {
    id: 'ajwaini-prawns',
    name: 'Tandoori Prawns Ajwaini',
    category: 'Starters',
    description:
      'Wild prawns marinated in carom seed yoghurt and lemon zest, blistered gently in the clay oven.',
    price: 680,
    dietary: 'Non-Vegetarian',
  },
  {
    id: 'murgh-makhani',
    name: 'Murgh Makhani',
    category: 'Main Course',
    description:
      'Char-roasted chicken simmered in a smooth heirloom tomato, fenugreek, and cultured butter gravy.',
    price: 520,
    dietary: 'Non-Vegetarian',
  },
  {
    id: 'dal-big-special',
    name: 'Dal Big Special',
    category: 'Main Course',
    description:
      'Whole black lentils slow-cooked overnight over embers and finished with fresh cream and ginger.',
    price: 380,
    dietary: 'Vegetarian',
  },
  {
    id: 'rogan-josh',
    name: 'Dum Gosht Rogan Josh',
    category: 'Main Course',
    description:
      'Tender bone-in lamb braised slowly with Kashmiri chilli, fennel, and aromatic whole spices.',
    price: 640,
    dietary: 'Non-Vegetarian',
  },
  {
    id: 'paneer-lababdar',
    name: 'Paneer Lababdar',
    category: 'Main Course',
    description:
      'Soft paneer cubes folded into a gently spiced onion, tomato, and cashew reduction.',
    price: 440,
    dietary: 'Vegetarian',
  },
  {
    id: 'subz-diwani-handi',
    name: 'Subz Diwani Handi',
    category: 'Main Course',
    description:
      'Seasonal garden vegetables simmered in a light spinach, coriander, and roasted garlic sauce.',
    price: 420,
    dietary: 'Vegetarian',
  },
  {
    id: 'butter-naan',
    name: 'Truffle Butter Naan',
    category: 'Breads & Rice',
    description:
      'Blistered leavened flatbread brushed with warm cultured butter and flaky sea salt.',
    price: 140,
    dietary: 'Vegetarian',
  },
  {
    id: 'garlic-paratha',
    name: 'Garlic Laccha Paratha',
    category: 'Breads & Rice',
    description:
      'Flaky multi-layered whole wheat bread finished with roasted garlic and fresh coriander.',
    price: 110,
    dietary: 'Vegetarian',
  },
  {
    id: 'subz-biryani',
    name: 'Dum Subz Biryani',
    category: 'Breads & Rice',
    description:
      'Aged basmati rice steamed under pastry with saffron milk, mint, and seasonal vegetables.',
    price: 440,
    dietary: 'Vegetarian',
  },
  {
    id: 'murgh-biryani',
    name: 'Royal Murgh Dum Biryani',
    category: 'Breads & Rice',
    description:
      'Fragrant saffron-layered basmati rice slow-cooked with marinated chicken and toasted onions.',
    price: 540,
    dietary: 'Non-Vegetarian',
  },
  {
    id: 'saffron-rasmalai',
    name: 'Saffron Pistachio Rasmalai',
    category: 'Desserts',
    description:
      'Poached cottage cheese discs steeped in chilled saffron cardamom milk with toasted pistachios.',
    price: 260,
    dietary: 'Vegetarian',
  },
  {
    id: 'gulab-jamun-tart',
    name: 'Warm Gulab Jamun Tart',
    category: 'Desserts',
    description:
      'Crisp almond pastry filled with warm reduced-milk dumplings and light rosewater syrup.',
    price: 280,
    dietary: 'Vegetarian',
  },
  {
    id: 'cardamom-mousse',
    name: 'Dark Chocolate Cardamom Mousse',
    category: 'Desserts',
    description:
      'Single-origin dark chocolate softly perfumed with freshly ground green cardamom.',
    price: 320,
    dietary: 'Vegetarian',
  },
  {
    id: 'shikanji',
    name: 'Fresh Mint & Lime Shikanji',
    category: 'Beverages',
    description:
      'Chilled hand-pressed lime cooler infused with garden mint and toasted cumin.',
    price: 160,
    dietary: 'Vegetarian',
  },
  {
    id: 'badam-thandai',
    name: 'Saffron Badam Thandai',
    category: 'Beverages',
    description:
      'Velvety almond milk delicately spiced with saffron, fennel, rose petals, and peppercorn.',
    price: 220,
    dietary: 'Vegetarian',
  },
  {
    id: 'masala-chai',
    name: 'Masala Chai',
    category: 'Beverages',
    description:
      'Assam tea leaves gently simmered with crushed ginger, cardamom, and whole milk.',
    price: 120,
    dietary: 'Vegetarian',
  },
  {
    id: 'virgin-mojito',
    name: 'Classic Virgin Mojito',
    category: 'Beverages',
    description:
      'Crisp sparkling soda muddled with fresh lime wedges, cane sugar, and crushed mint leaves.',
    price: 190,
    dietary: 'Vegetarian',
  },
];

function DishImage({ src, alt, title }: { src: string; alt: string; title: string }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#f3f1ed] px-4 text-center"
      >
        <UtensilsCrossed aria-hidden="true" className="h-5 w-5 text-gold-deep" strokeWidth={1.5} />
        <span className="font-heading text-[13px] font-medium text-charcoal">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={1200}
      height={900}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    />
  );
}

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All');

  const visibleItems =
    activeCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="w-full scroll-mt-[72px] border-t border-hairline bg-canvas py-16 sm:py-20 lg:scroll-mt-[80px] lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[56ch]">
            <p className="font-sans text-[12px] font-medium tracking-[0.18em] text-gold-deep">
              Our Menu
            </p>
            <h2
              id="menu-heading"
              className="font-heading mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.2] tracking-[-0.025em] text-charcoal [text-wrap:balance]"
            >
              Crafted for the table
            </h2>
            <p className="mt-4 font-sans text-[15px] leading-[1.68] text-charcoal-soft sm:text-[16px]">
              Seasonal Indian plates, slow-simmered classics, and fresh breads prepared to order.
            </p>
          </div>
        </div>

        {/* Featured Trio Showcase */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3 lg:mt-12 lg:gap-7">
          {FEATURED_DISHES.map((dish) => (
            <figure key={dish.title} className="group flex flex-col">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[4px] bg-[#f3f1ed]">
                <DishImage src={dish.src} alt={dish.alt} title={dish.title} />
              </div>
              <figcaption className="mt-3.5 flex items-baseline justify-between gap-4">
                <div>
                  <h3 className="font-heading text-[16px] font-semibold leading-snug text-charcoal">
                    {dish.title}
                  </h3>
                  <p className="mt-0.5 font-sans text-[13px] text-charcoal-soft">{dish.category}</p>
                </div>
                <span className="font-heading shrink-0 text-[15px] font-semibold text-charcoal tabular-nums">
                  ₹{dish.price}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter menu by course"
          className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-hairline sm:gap-x-8 lg:mt-16"
        >
          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="menu-items-panel"
                onClick={() => setActiveCategory(category)}
                className={`relative -mb-[1px] min-h-[44px] whitespace-nowrap shrink-0 pb-3 pt-2 font-sans text-[15px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep focus-visible:ring-offset-2 ${
                  isSelected
                    ? 'text-charcoal'
                    : 'text-charcoal-soft hover:text-charcoal'
                }`}
              >
                <span>{category}</span>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gold transition-transform duration-200 ease-out ${
                    isSelected ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Two-Column Editorial Menu Listing */}
        <div
          id="menu-items-panel"
          role="tabpanel"
          aria-label={`${activeCategory} menu items`}
          className="mt-2 grid grid-cols-1 gap-x-12 md:grid-cols-2 lg:gap-x-16"
        >
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between border-b border-hairline py-6"
            >
              <div className="flex items-baseline justify-between gap-6">
                <h3 className="font-heading text-[16px] font-semibold leading-snug tracking-[-0.01em] text-charcoal sm:text-[17px]">
                  {item.name}
                </h3>
                <span className="font-heading shrink-0 text-[15px] font-semibold leading-snug text-charcoal tabular-nums">
                  ₹{item.price}
                </span>
              </div>

              <p className="mt-2 max-w-[52ch] font-sans text-[14px] leading-[1.6] text-charcoal-soft sm:text-[15px]">
                {item.description}
              </p>

              <p className="mt-2.5 flex items-center gap-2 font-sans text-[12px] text-charcoal-soft">
                <span>{item.category}</span>
                <span aria-hidden="true">·</span>
                <span
                  className={
                    item.dietary === 'Vegetarian' ? 'text-gold-deep' : 'text-charcoal-soft'
                  }
                >
                  {item.dietary}
                </span>
              </p>
            </article>
          ))}
        </div>

        {/* Subtle Menu Footnote */}
        <p className="mt-10 font-sans text-[13px] leading-relaxed text-charcoal-soft">
          Prices are exclusive of applicable taxes. Please inform your server of any dietary
          preferences or allergies.
        </p>
      </div>
    </section>
  );
}
