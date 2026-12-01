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
import AdminLoginModal from './components/AdminLoginModal';
import AdminDashboard from './components/AdminDashboard';
import SpecialOfferBanner from './components/SpecialOfferBanner';
import Footer from './components/Footer';
import { TRANSLATIONS } from './data/translations';
import { MENU_ITEMS as DEFAULT_MENU } from './data/menuData';

gsap.registerPlugin(ScrollTrigger);

const INITIAL_RESERVATIONS = [
  {
    id: 'res-demo-1',
    confirmationCode: 'ARM-4821',
    name: 'Abebe Bikila',
    phone: '+251 911 234 567',
    email: 'abebe@example.com',
    guests: '4',
    date: '2026-12-02',
    time: '19:30',
    notes: 'Window table if available.',
    status: 'Confirmed',
  },
  {
    id: 'res-demo-2',
    confirmationCode: 'ARM-5190',
    name: 'Meron Tadesse',
    phone: '+251 922 876 543',
    email: 'meron@example.com',
    guests: '2',
    date: '2026-12-03',
    time: '20:00',
    notes: 'Trying the Classic Beef Burger.',
    status: 'Pending',
  },
];

const INITIAL_DISCOUNT = {
  active: true,
  percent: 15,
  title: 'Weekend Special on All Signature Burgers & Wood-Fired Pizzas!',
  code: 'AROMA15',
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const rootRef = useRef(null);
  const [lang, setLang] = useState(() => readStorage('aroma_lang', 'en'));
  const [reservationOpen, setReservationOpen] = useState(false);
  const [prefilledDish, setPrefilledDish] = useState('');

  // Manager / Admin state (persisted across refresh when on #/admin)
  const [adminLoginOpen, setAdminLoginOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() =>
    readStorage('aroma_admin_session', false)
  );
  const [isAdminRoute, setIsAdminRoute] = useState(
    () => typeof window !== 'undefined' && window.location.hash === '#/admin'
  );

  const showAdminDashboard = isAdminLoggedIn && isAdminRoute;

  useEffect(() => {
    const handleHashChange = () => {
      setIsAdminRoute(window.location.hash === '#/admin');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Managed live site data
  const [menuItems, setMenuItems] = useState(() => readStorage('aroma_menu', DEFAULT_MENU));
  const [reservations, setReservations] = useState(() =>
    readStorage('aroma_reservations', INITIAL_RESERVATIONS)
  );
  const [reviews, setReviews] = useState(() =>
    readStorage('aroma_reviews', TRANSLATIONS.en.testimonials.items)
  );
  const [specialDiscount, setSpecialDiscount] = useState(() =>
    readStorage('aroma_discount', INITIAL_DISCOUNT)
  );
  const [bannerDismissed, setBannerDismissed] = useState(false);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem('aroma_lang', JSON.stringify(lang));
      localStorage.setItem('aroma_admin_session', JSON.stringify(isAdminLoggedIn));
      localStorage.setItem('aroma_menu', JSON.stringify(menuItems));
      localStorage.setItem('aroma_reservations', JSON.stringify(reservations));
      localStorage.setItem('aroma_reviews', JSON.stringify(reviews));
      localStorage.setItem('aroma_discount', JSON.stringify(specialDiscount));
    } catch {
      // ignore storage quota errors
    }
  }, [lang, isAdminLoggedIn, menuItems, reservations, reviews, specialDiscount]);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'am' : 'en'));
  };

  const handleOpenReservation = (dish = '') => {
    setPrefilledDish(typeof dish === 'string' ? dish : '');
    setReservationOpen(true);
  };

  const handleResetDemo = () => {
    setMenuItems(DEFAULT_MENU);
    setReservations(INITIAL_RESERVATIONS);
    setReviews(TRANSLATIONS[lang].testimonials.items);
    setSpecialDiscount(INITIAL_DISCOUNT);
    setBannerDismissed(false);
  };

  useEffect(() => {
    if (showAdminDashboard) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-stagger', {
          y: 24,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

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
  }, [showAdminDashboard]);

  const enterAdminDashboard = () => {
    setIsAdminLoggedIn(true);
    window.location.hash = '#/admin';
    setIsAdminRoute(true);
  };

  const exitAdminDashboard = () => {
    setIsAdminLoggedIn(false);
    setIsAdminRoute(false);
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  };

  if (showAdminDashboard) {
    return (
      <AdminDashboard
        lang={lang}
        onToggleLang={handleToggleLang}
        reservations={reservations}
        onUpdateReservationStatus={(id, status) =>
          setReservations((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)))
        }
        onDeleteReservation={(id) =>
          setReservations((prev) => prev.filter((r) => r.id !== id))
        }
        menuItems={menuItems}
        onAddMenuItem={(item) => setMenuItems((prev) => [item, ...prev])}
        onUpdateMenuItem={(updated) =>
          setMenuItems((prev) => prev.map((item) => (item.id === updated.id ? updated : item)))
        }
        onDeleteMenuItem={(id) => setMenuItems((prev) => prev.filter((item) => item.id !== id))}
        reviews={reviews}
        onUpdateReview={(id, patch) =>
          setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)))
        }
        onDeleteReview={(id) => setReviews((prev) => prev.filter((r) => r.id !== id))}
        discount={specialDiscount}
        onSaveDiscount={(nextDiscount) => {
          setSpecialDiscount(nextDiscount);
          setBannerDismissed(false);
        }}
        onResetDemo={handleResetDemo}
        onExitAdmin={exitAdminDashboard}
      />
    );
  }

  return (
    <div ref={rootRef} className="min-h-screen bg-white text-[#333333]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#8BC53F] focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white focus:shadow-lg"
      >
        {t.nav.skipToContent}
      </a>

      {!bannerDismissed && (
        <SpecialOfferBanner
          discount={specialDiscount}
          onDismiss={() => setBannerDismissed(true)}
        />
      )}

      <Navbar
        lang={lang}
        onToggleLang={handleToggleLang}
        t={t}
        onOpenReservation={() => handleOpenReservation()}
        onOpenAdminLogin={() => setAdminLoginOpen(true)}
      />

      <main id="main-content" tabIndex={-1}>
        <Hero t={t} onOpenReservation={() => handleOpenReservation()} />
        <MenuSection
          lang={lang}
          t={t}
          menuItems={menuItems}
          onReserveDish={(dishName) => handleOpenReservation(dishName)}
        />
        <AboutSection t={t} />
        <TestimonialsSection
          lang={lang}
          t={t}
          menuItems={menuItems}
          reviews={reviews}
          onAddReview={(rev) => setReviews((prev) => [rev, ...prev])}
          onDeleteReview={(id) => setReviews((prev) => prev.filter((r) => r.id !== id))}
        />
        <ReservationSection t={t} onOpenReservation={() => handleOpenReservation()} />
      </main>

      <Footer t={t} onOpenReservation={() => handleOpenReservation()} />

      <ReservationModal
        t={t}
        isOpen={reservationOpen}
        onClose={() => setReservationOpen(false)}
        prefilledDish={prefilledDish}
        onNewReservation={(booking) => setReservations((prev) => [booking, ...prev])}
      />

      <AdminLoginModal
        lang={lang}
        isOpen={adminLoginOpen}
        onClose={() => setAdminLoginOpen(false)}
        onLoginSuccess={enterAdminDashboard}
      />
    </div>
  );
}
