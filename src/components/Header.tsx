import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us/' },
  { label: 'Our Menu', href: '/menu/' },
  { label: 'Gallery', href: '/gallery/' },
  { label: 'Contact', href: '/contact/' },
];

/**
 * Path to the client's original uploaded restaurant logo.
 * Replace `null` with the verified asset path (e.g., "/logo.png" or "/src/assets/...")
 * once the original logo file is provided. Proportions are preserved via object-contain.
 */
export const CLIENT_LOGO_SRC: string | null = null;

interface HeaderProps {
  currentPath: string;
  onNavigate?: (href: string) => void;
  logoSrc?: string | null;
}

export default function Header({
  currentPath,
  onNavigate,
  logoSrc = CLIENT_LOGO_SRC,
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setLogoFailed(false);
  }, [logoSrc]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event: globalThis.MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [mobileMenuOpen]);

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

    setMobileMenuOpen(false);
  };

  const showLogoImage = Boolean(logoSrc) && !logoFailed;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-[4px] focus:bg-charcoal focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:outline-none focus:ring-2 focus:ring-gold"
      >
        Skip to main content
      </a>

      <header
        ref={headerRef}
        className={`sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b transition-[border-color,box-shadow] duration-200 ease-out ${
          isScrolled
            ? 'border-[#dedede] shadow-[0_6px_24px_-12px_rgba(23,23,23,0.12)]'
            : 'border-hairline shadow-none'
        }`}
      >
        <div className="mx-auto flex h-[72px] w-full max-w-[1280px] items-center justify-between gap-6 px-4 sm:px-6 lg:h-[80px] lg:gap-8 lg:px-8">
          {/* Brand: Logo + Name & Tagline */}
          <a
            href="/"
            onClick={(event) => handleLinkClick(event, '/')}
            aria-label="Big Restaurant Fine Dining – Home"
            className="group flex shrink-0 items-center gap-3 rounded-[4px] py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep focus-visible:ring-offset-4 sm:gap-3.5"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden aspect-square sm:h-12 sm:w-12">
              {showLogoImage ? (
                <img
                  src={logoSrc as string}
                  alt="Big Restaurant Fine Dining logo"
                  width={48}
                  height={48}
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoFailed(true)}
                  className="h-full w-full object-contain"
                />
              ) : (
                <div
                  role="img"
                  aria-label="Big Restaurant Fine Dining logo"
                  className="flex h-full w-full items-center justify-center rounded-[4px] border border-gold/70 bg-white text-charcoal transition-colors duration-200 group-hover:border-gold-deep"
                >
                  <span className="font-heading text-[16px] font-semibold leading-none tracking-[0.04em] sm:text-[18px]">
                    BR
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-col justify-center">
              <span className="font-heading whitespace-nowrap text-[16px] font-semibold leading-[1.15] tracking-[0.04em] text-charcoal transition-colors duration-200 group-hover:text-black sm:text-[19px]">
                BIG RESTAURANT
              </span>
              <span className="font-sans mt-0.5 whitespace-nowrap text-[11px] font-medium leading-none tracking-[0.2em] text-gold-deep">
                FINE DINING
              </span>
            </div>
          </a>

          {/* Primary Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentPath === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(event) => handleLinkClick(event, item.href)}
                  className={`group relative whitespace-nowrap shrink-0 rounded-[2px] py-2 font-sans text-[15px] font-medium leading-none transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep focus-visible:ring-offset-4 ${
                    isActive
                      ? 'text-charcoal'
                      : 'text-charcoal-soft hover:text-charcoal'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left bg-gold transition-transform duration-200 ease-out ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Desktop Primary CTA & Mobile Menu Trigger */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href="/menu/"
              onClick={(event) => handleLinkClick(event, '/menu/')}
              className="group hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-[4px] bg-gold px-6 py-2.5 font-heading text-[14px] font-semibold leading-none tracking-[0.01em] text-charcoal shadow-[0_1px_2px_rgba(23,23,23,0.08)] transition-[background-color,box-shadow,transform] duration-200 ease-out hover:bg-gold-hover hover:shadow-[0_4px_14px_-4px_rgba(201,154,69,0.5)] active:bg-gold-active active:translate-y-[0.5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep focus-visible:ring-offset-2 lg:inline-flex"
            >
              <span>Explore Menu</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                strokeWidth={2}
              />
            </a>

            <button
              ref={toggleButtonRef}
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border border-hairline bg-white text-charcoal transition-colors duration-200 hover:border-gold hover:bg-[#fafafa] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep focus-visible:ring-offset-2 lg:hidden"
            >
              {mobileMenuOpen ? (
                <X aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
              ) : (
                <Menu aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          aria-hidden={!mobileMenuOpen}
          className={`absolute inset-x-0 top-full border-b border-hairline bg-white shadow-[0_16px_40px_-16px_rgba(23,23,23,0.14)] transition-[opacity,transform,visibility] duration-200 ease-out lg:hidden ${
            mobileMenuOpen
              ? 'visible translate-y-0 opacity-100'
              : 'invisible -translate-y-2 opacity-0'
          }`}
        >
          <div className="mx-auto max-w-[1280px] px-4 pt-2 pb-6 sm:px-6">
            <ul className="divide-y divide-hairline">
              {NAV_ITEMS.map((item) => {
                const isActive = currentPath === item.href;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      tabIndex={mobileMenuOpen ? 0 : -1}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(event) => handleLinkClick(event, item.href)}
                      className={`flex min-h-[48px] items-center justify-between rounded-[2px] py-3 font-sans text-[15px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep focus-visible:ring-inset ${
                        isActive
                          ? 'text-charcoal'
                          : 'text-charcoal-soft hover:text-charcoal'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-[1.5px] w-5 bg-gold"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-5">
              <a
                href="/menu/"
                tabIndex={mobileMenuOpen ? 0 : -1}
                onClick={(event) => handleLinkClick(event, '/menu/')}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-[4px] bg-gold px-6 py-3 font-heading text-[14px] font-semibold leading-none tracking-[0.01em] text-charcoal transition-colors duration-200 hover:bg-gold-hover active:bg-gold-active focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep focus-visible:ring-offset-2"
              >
                <span>Explore Menu</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
              </a>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
