import { useState, useEffect } from 'react';
import { Menu, X, CalendarCheck, Globe, ShieldCheck } from 'lucide-react';
import { NAV_LINKS } from '../data/menuData';

export default function Navbar({ lang, onToggleLang, t, onOpenReservation, onOpenAdminLogin }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_8px_30px_rgba(51,51,51,0.08)] py-3'
          : 'bg-white/90 backdrop-blur-sm py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Aroma Brand Logo */}
        <a
          href="#home"
          className="group flex items-center gap-3 rounded-xl focus-visible:outline-offset-4"
          aria-label="Aroma Restaurant Home"
        >
          <img
            src="/images/logo.jpg"
            alt="Aroma Restaurant Logo"
            className="h-11 w-11 rounded-xl object-cover shadow-sm transition-transform duration-300 group-hover:scale-105"
            width="44"
            height="44"
          />
          <div className="flex flex-col leading-none">
            <span className="font-display text-2xl font-bold tracking-tight text-[#333333]">
              {t.brand.name}
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8BC53F]">
              {t.brand.tagline}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          <ul className="flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative py-2 text-sm font-semibold text-[#333333] transition-colors duration-200 hover:text-[#8BC53F] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#8BC53F] after:transition-all after:duration-300 hover:after:w-full"
                >
                  {t.nav[link.key]}
                </a>
              </li>
            ))}
          </ul>

          {/* Language Switcher */}
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'en' ? 'Switch language to Amharic' : 'Switch language to English'}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#333333]/15 bg-[#FAFAFA] px-3.5 py-2 text-xs font-bold text-[#333333] transition-colors hover:border-[#8BC53F] hover:text-[#679a26]"
          >
            <Globe className="h-3.5 w-3.5 text-[#8BC53F]" aria-hidden="true" />
            <span>{lang === 'en' ? 'አማርኛ' : 'English'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenAdminLogin}
            aria-label="Manager Login"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#333333]/15 bg-white px-3.5 py-2 text-xs font-bold text-[#333333]/80 transition-colors hover:border-[#8BC53F] hover:text-[#5b8722]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#8BC53F]" aria-hidden="true" />
            <span>{lang === 'am' ? 'አስተዳዳሪ' : 'Manager'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenReservation}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#8BC53F] px-6 py-2.5 text-sm font-bold text-white shadow-[0_6px_20px_rgba(139,197,63,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#74ab2c] hover:shadow-[0_10px_24px_rgba(139,197,63,0.45)] active:translate-y-0"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            {t.nav.reserve}
          </button>
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'en' ? 'Switch language to Amharic' : 'Switch language to English'}
            className="inline-flex h-10 cursor-pointer items-center gap-1 rounded-full border border-[#333333]/15 bg-[#FAFAFA] px-3 text-xs font-bold text-[#333333]"
          >
            <Globe className="h-3.5 w-3.5 text-[#8BC53F]" aria-hidden="true" />
            <span>{lang === 'en' ? 'አማ' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenAdminLogin}
            aria-label="Manager Login"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#333333]/15 bg-white px-3.5 py-2 text-xs font-bold text-[#333333]/80 transition-colors hover:border-[#8BC53F] hover:text-[#5b8722]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#8BC53F]" aria-hidden="true" />
            <span>{lang === 'am' ? 'አስተዳዳሪ' : 'Manager'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenReservation}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#8BC53F] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#74ab2c]"
          >
            {t.nav.reserveShort}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#333333]/10 bg-white text-[#333333] transition-colors hover:border-[#8BC53F] hover:text-[#8BC53F]"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        hidden={!mobileMenuOpen}
        className="border-t border-[#333333]/10 bg-white px-4 pb-6 pt-3 shadow-lg md:hidden"
      >
        <nav aria-label="Mobile">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleNavClick}
                  className="block rounded-xl px-4 py-3 text-base font-semibold text-[#333333] transition-colors hover:bg-[#8BC53F]/10 hover:text-[#8BC53F]"
                >
                  {t.nav[link.key]}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenAdminLogin();
            }}
            className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#333333]/15 bg-[#FAFAFA] px-6 py-3 text-sm font-bold text-[#333333]"
          >
            <ShieldCheck className="h-4 w-4 text-[#8BC53F]" aria-hidden="true" />
            {lang === 'am' ? 'አስተዳዳሪ መግቢያ' : 'Manager Login'}
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenReservation();
            }}
            className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#8BC53F] px-6 py-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#74ab2c]"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            {t.nav.reserve}
          </button>
        </nav>
      </div>
    </header>
  );
}
