import { useState, type MouseEvent } from 'react';
import { ArrowRight, UtensilsCrossed } from 'lucide-react';

interface AboutUsProps {
  onNavigate?: (href: string) => void;
}

interface PillarItem {
  index: string;
  title: string;
  description: string;
}

const PILLARS: readonly PillarItem[] = [
  {
    index: '01.',
    title: 'Seasonal Kitchen',
    description:
      'Fresh produce and whole spices prepared to order, balancing familiar regional flavours with refined technique.',
  },
  {
    index: '02.',
    title: 'Gracious Hospitality',
    description:
      'Attentive, unhurried table service designed to make every lunch, dinner, and celebration feel effortless.',
  },
  {
    index: '03.',
    title: 'Composed Atmosphere',
    description:
      'Soft natural light, crisp linen tables, and calm acoustics suited for both family gatherings and quiet evenings.',
  },
];

const DINING_ROOM_IMAGE = '/src/assets/images/about_dining_room_1797842009336.jpg';
const PLATING_IMAGE = '/src/assets/images/about_signature_plating_1797842009904.jpg';

interface EditorialImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  fallbackTitle: string;
  className?: string;
}

function EditorialImage({
  src,
  alt,
  width,
  height,
  fallbackTitle,
  className = '',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center gap-3 bg-[#f3f1ed] px-6 text-center text-charcoal-soft ${className}`}
      >
        <UtensilsCrossed aria-hidden="true" className="h-6 w-6 text-gold-deep" strokeWidth={1.5} />
        <span className="font-heading text-[13px] font-medium tracking-[0.02em] text-charcoal">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02] ${className}`}
    />
  );
}

export default function AboutUs({ onNavigate }: AboutUsProps) {
  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    if (onNavigate) {
      event.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <section
      id="about-us"
      aria-labelledby="about-us-heading"
      className="w-full scroll-mt-[72px] bg-white py-16 sm:py-20 lg:scroll-mt-[80px] lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-16">
          {/* Editorial Story Column */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="font-sans text-[12px] font-medium tracking-[0.18em] text-gold-deep">
              About Us
            </p>

            <h1
              id="about-us-heading"
              className="font-heading mt-3 text-[clamp(1.9rem,3.2vw,2.75rem)] font-semibold leading-[1.18] tracking-[-0.025em] text-charcoal [text-wrap:balance]"
            >
              Thoughtful cooking, served with quiet grace
            </h1>

            <div aria-hidden="true" className="mt-6 h-[1.5px] w-12 bg-gold" />

            <div className="mt-6 space-y-4 font-sans text-[15px] leading-[1.7] text-charcoal-soft sm:text-[16px]">
              <p className="max-w-[54ch]">
                At Big Restaurant in Dhanbad, Jharkhand, dining is shaped around fresh ingredients,
                composed flavours, and an unhurried table. Every dish is prepared to order,
                honouring comforting regional heritage alongside clean contemporary presentation.
              </p>
              <p className="max-w-[54ch]">
                Whether you are gathering with family, hosting guests, or pausing for a quiet
                evening meal, our dining room is designed for warmth, calm conversation, and
                attentive hospitality from welcome to final course.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="/menu/"
                onClick={(event) => handleLinkClick(event, '/menu/')}
                className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-[4px] bg-gold px-6 py-2.5 font-heading text-[14px] font-semibold leading-none tracking-[0.01em] text-charcoal shadow-[0_1px_2px_rgba(23,23,23,0.08)] transition-[background-color,box-shadow,transform] duration-200 ease-out hover:bg-gold-hover hover:shadow-[0_4px_14px_-4px_rgba(201,154,69,0.5)] active:bg-gold-active active:translate-y-[0.5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep focus-visible:ring-offset-2"
              >
                <span>Explore Menu</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                  strokeWidth={2}
                />
              </a>

              <a
                href="/contact/"
                onClick={(event) => handleLinkClick(event, '/contact/')}
                className="group relative inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-[2px] font-sans text-[15px] font-medium text-charcoal transition-colors duration-200 hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep focus-visible:ring-offset-4"
              >
                <span>Contact Us</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-2 h-[1.5px] origin-left scale-x-100 bg-gold/70 transition-colors duration-200 group-hover:bg-gold"
                />
              </a>
            </div>
          </div>

          {/* Photography Composition Column */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:gap-5 lg:col-span-7">
            <figure className="group overflow-hidden rounded-[4px] bg-[#f3f1ed] sm:col-span-7">
              <div className="aspect-[4/3] h-full w-full sm:aspect-auto sm:min-h-[380px] lg:min-h-[440px]">
                <EditorialImage
                  src={DINING_ROOM_IMAGE}
                  alt="Warm sunlit dining room at Big Restaurant with crisp white linen tables and brass lighting"
                  width={1200}
                  height={900}
                  fallbackTitle="Main Dining Room"
                />
              </div>
              <figcaption className="sr-only">
                The main dining room at Big Restaurant featuring linen-draped tables and soft natural light.
              </figcaption>
            </figure>

            <figure className="group overflow-hidden rounded-[4px] bg-[#f3f1ed] sm:col-span-5">
              <div className="aspect-[4/3] h-full w-full sm:aspect-auto sm:min-h-[380px] lg:min-h-[440px]">
                <EditorialImage
                  src={PLATING_IMAGE}
                  alt="Plated contemporary fine-dining dish on matte ivory ceramic tableware with brushed gold cutlery"
                  width={1200}
                  height={900}
                  fallbackTitle="Signature Plating"
                />
              </div>
              <figcaption className="sr-only">
                Contemporary dish plated with brushed gold cutlery and saffron reduction.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Three-Column Unboxed Philosophy Strip */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-hairline pt-10 md:grid-cols-3 md:gap-10 lg:mt-20 lg:gap-12 lg:pt-12">
          {PILLARS.map((pillar) => (
            <div key={pillar.index} className="flex flex-col">
              <span className="font-heading text-[13px] font-semibold tracking-[0.06em] text-gold-deep tabular-nums">
                {pillar.index}
              </span>
              <h2 className="font-heading mt-2 text-[18px] font-semibold leading-snug tracking-[-0.015em] text-charcoal">
                {pillar.title}
              </h2>
              <p className="mt-2.5 max-w-[38ch] font-sans text-[15px] leading-[1.65] text-charcoal-soft">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
