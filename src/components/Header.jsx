import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import BrandLogo from './BrandLogo';
import ThemeToggle from './ThemeToggle';
import { Menu, X, ArrowUpRight, Calendar, Compass } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';
import { usePreloader } from '../context/PreloaderContext';

function NavItem({ link, idx, location, headerRevealed, isSettled, overDark, keepDark }) {
  const isCurrentActive = link.path === '/'
    ? location.pathname === '/'
    : location.pathname === link.path ||
      (link.path === '/facilities' && location.pathname === '/campus') ||
      (link.path === '/events' && location.pathname === '/student-life');

  return (
    <NavLink
      key={link.name}
      to={link.path}
      style={{
        opacity: headerRevealed ? 1 : 0,
        transform: headerRevealed ? 'translate3d(0, 0, 0)' : 'translate3d(0, -6px, 0)',
        transition: isSettled
          ? 'color 300ms cubic-bezier(0.22,1,0.36,1)'
          : `opacity 300ms ease-out ${40 + idx * 30}ms, transform 300ms ease-out ${40 + idx * 30}ms, color 300ms cubic-bezier(0.22,1,0.36,1)`
      }}
      className={`group relative text-[10px] xl:text-[11px] 2xl:text-[11.5px] tracking-[0.14em] xl:tracking-[0.18em] uppercase font-semibold font-sans py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A876] ${keepDark ? 'header-keep-dark' : ''} ${
        isCurrentActive
          ? overDark ? 'text-[#FAF8F5]' : 'text-[#131E18]'
          : overDark ? 'text-[#FAF8F5]/70 hover:text-[#FAF8F5]' : 'text-[#131E18]/70 hover:text-[#131E18]'
      }`}
    >
      <span className="inline-block transition-transform duration-250 group-hover:-translate-y-0.5 whitespace-nowrap">
        {link.name}
      </span>
      {/* Active Solid Underline */}
      {isCurrentActive && (
        <span className={`absolute -bottom-1 left-0 right-0 h-[2px] transition-all duration-200 ${overDark ? 'bg-[#C9A876]' : 'bg-[#131E18]'}`} />
      )}
      {/* Hover Animated Gold Underline (Expands smoothly from left) */}
      {!isCurrentActive && (
        <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-[#C9A876] transition-all duration-300 ease-out group-hover:w-full" />
      )}
    </NavLink>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const mobileMenuRef = useRef(null);
  const scrollRaf = useRef(0);

  let preloaderData = null;
  try {
    preloaderData = usePreloader();
  } catch (e) {
    preloaderData = null;
  }

  const headerRevealed = preloaderData?.headerRevealed ?? true;
  const isSettled = preloaderData?.isSettled ?? true;

  // Track the theme: the toggle flips a `dark` class on <html>.
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
  );
  useEffect(() => {
    const el = document.documentElement;
    const sync = () => setIsDark(el.classList.contains('dark'));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(el, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // One state update per animation frame, so scrolling never re-renders
    // the whole header on every scroll tick.
    const handleScroll = () => {
      if (scrollRaf.current) return;
      scrollRaf.current = requestAnimationFrame(() => {
        scrollRaf.current = 0;
        const currentScrollY = window.scrollY;

        // Determine whether scrolled past top threshold (colours flip once
        // the wash is mostly faded in, so the change never snaps and the
        // text never passes through a low-contrast mid-grey stage)
        setScrolled(currentScrollY > 100);
        setScrollY(currentScrollY);

        // The bar never hides on scroll: it stays visible and only changes
        // colour (dark over the dark hero, light over light content).
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollRaf.current) cancelAnimationFrame(scrollRaf.current);
    };
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open & handle Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Academics', path: '/academics' },
    { name: 'Sports', path: '/sports' },
    { name: 'Facilities', path: '/facilities' },
    { name: 'Events', path: '/events' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' }
  ];

  // Pages whose hero is dark: at the top the bar must switch to light text
  // so it stays readable; once you scroll onto light content it flips back
  // to the normal light bar with dark text.
  const darkHeroPages = ['/sports'];
  const overDarkHero = darkHeroPages.includes(location.pathname) && !scrolled;
  // In dark mode every non-home hero is dark at the top (page heroes dim
  // under the dark theme), so the nav goes light there too. The home hero
  // photo stays bright, so it keeps dark text.
  const darkTop = isDark && !scrolled && location.pathname !== '/';
  const overDark = overDarkHero || darkTop;
  // At the top of any other page the header sits over a bright photo/cream,
  // so in LIGHT mode its text must stay dark to remain readable there.
  const atTopBright = !scrolled && !darkHeroPages.includes(location.pathname) && !isDark;
  // The wash fades in gradually with scroll (0 at the top, full at 140px)
  // instead of snapping on at a threshold.
  const washOpacity = Math.min(scrollY / 140, 1);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 ${isSettled ? 'z-40' : 'z-[60]'} transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex justify-center translate-y-0 py-2 sm:py-2.5 px-3 sm:px-6`}
        style={{ pointerEvents: headerRevealed ? 'auto' : 'none' }}
      >
        {/* Scroll wash: full-width, fades in with scroll — the bar blends with
            the page edge to edge and never reads as a floating pill */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[#FAF8F5]/85 backdrop-blur-md pointer-events-none"
          style={{ opacity: washOpacity }}
        />
        <div
          className="relative w-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center justify-between max-w-7xl px-4 sm:px-7 py-2 sm:py-2.5 border-0 shadow-none bg-transparent"
        >
          {/* LEFT: School Logo with Persistent Single-Element Journey Support */}
          <div className={`relative flex items-center shrink-0 ${atTopBright ? 'header-keep-dark' : ''}`}>
            <BrandLogo
              variant={overDark ? 'light' : 'dark'}
              showSubtitle={true}
              compactMobile={true}
              isHeaderLogo={true}
            />
          </div>

          {/* CENTER: Desktop Navigation (Styled with subtle magnetic feel & gold underline reveal) */}
          <nav
            aria-label="Main Navigation"
            className="relative hidden lg:flex items-center space-x-3 xl:space-x-5 2xl:space-x-7"
          >
            {navLinks.map((link, idx) => (
              <NavItem
                key={link.name}
                link={link}
                idx={idx}
                location={location}
                headerRevealed={headerRevealed}
                isSettled={isSettled}
                overDark={overDark}
                keepDark={atTopBright}
              />
            ))}
          </nav>

          {/* RIGHT: Desktop Actions (THEME TOGGLE + VISIT US + APPLY ↗) */}
          <div 
            className="relative hidden lg:flex items-center space-x-5 xl:space-x-7 shrink-0"
            style={{
              opacity: headerRevealed ? 1 : 0,
              transform: headerRevealed ? 'translateY(0)' : 'translateY(-6px)',
              transition: isSettled ? 'none' : 'opacity 320ms ease-out 320ms, transform 320ms ease-out 320ms'
            }}
          >
            <ThemeToggle overDark={overDark} keepDark={atTopBright} />
            <Link
              to="/admissions/visit"
              className={`text-[11.5px] tracking-[0.2em] uppercase font-semibold font-sans hover:text-[#C9A876] hover:-translate-y-0.5 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] min-h-[44px] px-2 flex items-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A876] ${
                overDark ? 'text-[#FAF8F5]/85' : 'text-[#131E18]/80'
              } ${atTopBright ? 'header-keep-dark' : ''}`}
            >
              VISIT US
            </Link>
            <Link
              to="/admissions/apply"
              className={`group relative inline-flex items-center gap-2.5 text-[11px] tracking-[0.2em] uppercase font-bold font-sans hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] px-5 py-2.5 min-h-[44px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-sm hover:shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A876] ${
                overDark
                  ? 'text-[#131E18] bg-[#C9A876] hover:bg-[#D4A84D]'
                  : 'text-[#FAF8F5] bg-[#131E18] hover:bg-[#1A2821]'
              }`}
            >
              <span>APPLY</span>
              <ArrowUpRight className={`w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5 ${overDark ? 'text-[#131E18]' : 'text-[#C9A876]'}`} />
            </Link>
          </div>

          {/* MOBILE: Theme Toggle + Refined Menu Button */}
          <div
            className="relative flex items-center gap-1 lg:hidden"
            style={{
              opacity: headerRevealed ? 1 : 0,
              transform: headerRevealed ? 'translateY(0)' : 'translateY(-6px)',
              transition: isSettled ? 'none' : 'opacity 320ms ease-out 320ms, transform 320ms ease-out 320ms'
            }}
          >
            <ThemeToggle overDark={overDark} keepDark={atTopBright} />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`min-h-[44px] min-w-[44px] px-3.5 py-2 flex items-center justify-center gap-2 border bg-transparent transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A876] rounded-full ${atTopBright ? 'header-keep-dark' : ''} ${
                overDark
                  ? 'border-white/30 text-[#FAF8F5] hover:border-[#C9A876]'
                  : 'border-[#131E18]/20 text-[#131E18] hover:border-[#131E18]'
              }`}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-menu"
            >
              <span className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase">
                {mobileMenuOpen ? 'CLOSE' : 'MENU'}
              </span>
              <div className="w-4 h-4 relative flex items-center justify-center">
                {mobileMenuOpen ? (
                  <X className="w-4 h-4 text-[#C9A876]" />
                ) : (
                  <Menu className={`w-4 h-4 ${overDark ? 'text-[#FAF8F5]' : 'text-[#131E18]'}`} />
                )}
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE FULL-SCREEN NAVIGATION OVERLAY */}
      <div
        id="mobile-navigation-menu"
        ref={mobileMenuRef}
        className={`fixed inset-0 z-50 bg-[#131E18] text-[#FAF8F5] transition-all duration-300 ease-out lg:hidden flex flex-col ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto visible' : 'opacity-0 pointer-events-none invisible'
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        {/* Mobile Header Bar */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <BrandLogo variant="light" isHeaderLogo={false} />
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="min-h-[44px] min-w-[44px] px-3 py-2 flex items-center justify-center gap-2 border border-white/20 text-[#FAF8F5] hover:border-[#C9A876] hover:text-[#C9A876] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A876] rounded-full"
            aria-label="Close navigation menu"
          >
            <span className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase">
              CLOSE
            </span>
            <X className="w-4 h-4 text-[#C9A876]" />
          </button>
        </div>

        {/* Navigation List & Actions */}
        <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-8 flex flex-col justify-between space-y-8">
          <div className="space-y-6">
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#C9A876] font-sans font-semibold block">
              INSTITUTIONAL NAVIGATION
            </span>
            <nav className="space-y-1.5">
              {navLinks.map((link, idx) => {
                const isCurrentActive = link.path === '/'
                  ? location.pathname === '/'
                  : location.pathname === link.path ||
                    (link.path === '/facilities' && location.pathname === '/campus') ||
                    (link.path === '/events' && location.pathname === '/student-life');
                return (
                  <div key={link.name}>
                    <NavLink
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`min-h-[44px] flex items-center font-serif text-2xl sm:text-3xl transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A876] px-2 py-1 ${
                        isCurrentActive ? 'text-[#C9A876] italic pl-4' : 'text-[#FAF8F5]/90 hover:text-[#C9A876]'
                      }`}
                    >
                      <span className="text-xs font-sans tracking-widest text-[#C9A876]/70 mr-3 shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{link.name}</span>
                    </NavLink>
                  </div>
                );
              })}
            </nav>
          </div>

          {/* Bottom Actions: Book a Visit & Apply Now */}
          <div className="pt-6 border-t border-white/10 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Link
                to="/admissions/visit"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full min-h-[44px] flex items-center justify-center gap-2 py-3 px-5 border border-white/25 text-xs tracking-[0.18em] uppercase font-medium text-[#FAF8F5] hover:border-[#C9A876] hover:text-[#C9A876] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A876] rounded-full"
              >
                <Calendar className="w-4 h-4 text-[#C9A876]" />
                <span>Book a Visit</span>
              </Link>
              <Link
                to="/admissions/apply"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full min-h-[44px] flex items-center justify-center gap-2 py-3 px-5 bg-[#C9A876] text-[#131E18] text-xs tracking-[0.18em] uppercase font-semibold hover:bg-[#D4A84D] transition-colors cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF8F5] rounded-full"
              >
                <Compass className="w-4 h-4" />
                <span>Apply Now</span>
              </Link>
            </div>
            <div className="text-[11px] text-white/50 tracking-wider font-sans pt-1">
              {SCHOOL_INFO.location} · {SCHOOL_INFO.email}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
