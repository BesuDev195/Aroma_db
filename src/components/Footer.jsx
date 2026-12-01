import { Instagram, Facebook, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { NAV_LINKS } from '../data/menuData';

function TikTokIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

export default function Footer({ t, onOpenReservation }) {
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-white/10 bg-[#1a1a1a] text-white">
      {/* Banner Background Image with Decreased Opacity */}
      <img
        src="/images/banner.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161616]/90 via-[#1a1a1a]/70 to-[#1a1a1a]/85"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-3">
            <a href="#home" className="inline-flex items-center gap-3">
              <img
                src="/images/logo.jpg"
                alt="Aroma Restaurant Logo"
                loading="lazy"
                width="44"
                height="44"
                className="h-11 w-11 rounded-xl object-cover"
              />
              <div>
                <span className="font-display text-2xl font-bold text-white">{t.brand.name}</span>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8BC53F]">
                  {t.brand.tagline}
                </p>
              </div>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-white/70">{t.footer.description}</p>

            {/* Social Media Icons */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.instagram.com/aromarestaurantdb/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Aroma on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-all duration-200 hover:border-[#8BC53F] hover:bg-[#8BC53F] hover:text-white"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://web.facebook.com/Aromarestaurantdb"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Aroma on Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-all duration-200 hover:border-[#8BC53F] hover:bg-[#8BC53F] hover:text-white"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://www.tiktok.com/@aromarestaurantdb"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Aroma on TikTok"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-all duration-200 hover:border-[#8BC53F] hover:bg-[#8BC53F] hover:text-white"
              >
                <TikTokIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.quickLinks}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-[#8BC53F]"
                  >
                    {t.nav[link.key]}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenReservation}
                  className="cursor-pointer text-sm text-[#8BC53F] transition-colors hover:underline"
                >
                  {t.nav.reserve}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.contactUs}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8BC53F]" aria-hidden="true" />
                <span>{t.reservation.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#8BC53F]" aria-hidden="true" />
                <span>+1 (555) 234-5678</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#8BC53F]" aria-hidden="true" />
                <span>hello@aromarestaurant.com</span>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.openingHours}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              {t.footer.hours.map((slot) => (
                <li key={slot.days} className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8BC53F]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white/90">{slot.days}</p>
                    <p className="text-xs text-white/65">{slot.hours}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Large Transparent PNG Restaurant Character Mascot */}
          <div className="flex justify-center lg:col-span-3 lg:justify-end">
            <img
              src="/images/character.png"
              alt="Aroma Restaurant Character Mascot"
              loading="lazy"
              width="260"
              height="286"
              className="h-auto w-48 drop-shadow-[0_18px_32px_rgba(0,0,0,0.5)] transition-transform duration-300 hover:scale-105 sm:w-56 lg:w-64"
            />
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/55 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {t.footer.copyright}
          </p>
          <p>{t.footer.crafted}</p>
        </div>
      </div>
    </footer>
  );
}
