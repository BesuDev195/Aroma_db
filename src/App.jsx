import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import AboutSection from './components/AboutSection';
import TestimonialsSection from './components/TestimonialsSection';
import ReservationSection from './components/ReservationSection';
import ReservationModal from './components/ReservationModal';
import Footer from './components/Footer';
import { TRANSLATIONS } from './data/translations';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef(null);
  const [lang, setLang] = useState('en');
  const [reservationOpen, setReservationOpen] = useState(false);
  const [prefilledDish, setPrefilledDish] = useState('');

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'am' : 'en'));
  };

  const handleOpenReservation = (dish = '') => {
    setPrefilledDish(typeof dish === 'string' ? dish : '');
    setReservationOpen(true);
  };

  useEffect(() => {
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // Desktop & Tablet: Exploded Burger on Scroll + Independent Food Choreography
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        // 1. Initial Hero Entrance
        gsap.from('.hero-stagger', {
          y: 24,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        // 2. 3-Image Overlaid Collage Scroll Choreography (banner, burger, pizza separate smoothly on scroll down & return on scroll up)
        const burgerTl = gsap.timeline({
          scrollTrigger: {
            trigger: '#home',
            start: 'top 76px',
            end: '+=360',
            scrub: 0.9,
            pin: true,
            pinSpacing: true,
            invalidateOnRefresh: true,
          },
        });

        burgerTl
          .to('.hero-layer-banner', { y: -28, scale: 1.03, ease: 'power1.inOut' }, 0)
          .to('.hero-layer-burger', { y: 24, x: -16, rotation: -3, scale: 1.05, ease: 'power1.inOut' }, 0)
          .to('.hero-layer-pizza', { y: 36, x: 18, rotation: 4, scale: 1.06, ease: 'power1.inOut' }, 0);

        // 3. Independent floating food animations in Menu section

        gsap.to('.menu-float-chicken', {
          y: -110,
          x: 45,
          rotation: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: '#menu',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        });

        gsap.to('.menu-float-sandwich', {
          y: -120,
          x: -45,
          rotation: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: '#menu',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        });
      });

      // Mobile: Gentler real burger scroll motion
      mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.to('.hero-burger-wrapper', {
          y: 40,
          scale: 0.95,
          ease: 'none',
          scrollTrigger: {
            trigger: '#home',
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        });
      });

      // Menu cards: subtle lift on enter without getting stuck at low opacity
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('.menu-card').forEach((card) => {
          gsap.fromTo(
            card,
            { y: 24, opacity: 0.85 },
            {
              y: 0,
              opacity: 1,
              duration: 0.45,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 95%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        });

        gsap.from('.about-content', {
          x: 28,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '#about',
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
        });

        gsap.from('.reservation-box', {
          y: 28,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '#reservation',
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
        });
      });
    }, rootRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen bg-white text-[#333333]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#8BC53F] focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white focus:shadow-lg"
      >
        {t.nav.skipToContent}
      </a>

      <Navbar
        lang={lang}
        onToggleLang={handleToggleLang}
        t={t}
        onOpenReservation={() => handleOpenReservation()}
      />

      <main id="main-content" tabIndex={-1}>
        <Hero t={t} onOpenReservation={() => handleOpenReservation()} />
        <MenuSection
          lang={lang}
          t={t}
          onReserveDish={(dishName) => handleOpenReservation(dishName)}
        />
        <AboutSection t={t} />
        <TestimonialsSection lang={lang} t={t} />
        <ReservationSection t={t} onOpenReservation={() => handleOpenReservation()} />
      </main>

      <Footer t={t} onOpenReservation={() => handleOpenReservation()} />

      <ReservationModal
        t={t}
        isOpen={reservationOpen}
        onClose={() => setReservationOpen(false)}
        prefilledDish={prefilledDish}
      />
    </div>
  );
}
