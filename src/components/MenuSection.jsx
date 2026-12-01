import { useEffect, useState } from 'react';
import { Flame } from 'lucide-react';
import { MENU_ITEMS } from '../data/menuData';

export default function MenuSection({ lang, t, onReserveDish }) {
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    setActiveCategory('all');
  }, [lang]);

  const categories = [
    { key: 'all', label: t.menu.allCategory },
    ...Array.from(new Set(MENU_ITEMS.map((item) => item[lang].category))).map((cat) => ({
      key: cat,
      label: cat,
    })),
  ];

  const filteredItems =
    activeCategory === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item[lang].category === activeCategory);

  return (
    <section
      id="menu"
      className="relative overflow-visible border-y border-[#333333]/6 bg-[#FAF9F6]/85 py-20 sm:py-28"
    >
      {/* Independent Scroll-Floating Decorative Food Elements */}
      <div
        aria-hidden="true"
        className="menu-float-chicken pointer-events-none absolute -left-8 top-24 z-0 hidden w-36 opacity-25 lg:block"
      >
        <img
          src="/images/grilled-chicken.png"
          alt=""
          loading="lazy"
          className="h-28 w-36 rounded-3xl object-cover shadow-lg"
        />
      </div>

      <div
        aria-hidden="true"
        className="menu-float-sandwich pointer-events-none absolute -right-8 bottom-24 z-0 hidden w-36 opacity-25 lg:block"
      >
        <img
          src="/images/chicken-burger.png"
          alt=""
          loading="lazy"
          className="h-32 w-36 rounded-3xl object-cover shadow-lg"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#8BC53F]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#5b8722]">
            <Flame className="h-3.5 w-3.5 text-[#8BC53F]" aria-hidden="true" />
            {t.menu.eyebrow}
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#333333] sm:text-4xl lg:text-5xl">
            {t.menu.title}
          </h2>
          <p className="mt-4 text-base text-[#333333]/75 sm:text-lg">
            {t.menu.subtitle}
          </p>
        </div>

        {/* Category Filter Pills */}
        <div
          role="group"
          aria-label="Filter menu by category"
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category.key;
            return (
              <button
                key={category.key}
                type="button"
                onClick={() => setActiveCategory(category.key)}
                aria-pressed={isActive}
                className={`cursor-pointer rounded-full px-5 py-2 text-xs font-bold transition-all duration-200 sm:text-sm ${
                  isActive
                    ? 'bg-[#8BC53F] text-white shadow-[0_6px_16px_rgba(139,197,63,0.35)]'
                    : 'border border-[#333333]/10 bg-white text-[#333333]/80 hover:border-[#8BC53F] hover:text-[#8BC53F]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Menu Cards Grid */}
        <div className="menu-grid mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const localized = item[lang];
            return (
              <article
                key={item.id}
                className="menu-card group flex flex-col overflow-hidden rounded-3xl border border-[#333333]/8 bg-white shadow-[0_10px_30px_rgba(51,51,51,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#8BC53F]/50 hover:shadow-[0_20px_45px_rgba(51,51,51,0.12)]"
              >
                {/* Food Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f4f6f1]">
                  <img
                    src={item.image}
                    alt={localized.name}
                    loading="lazy"
                    width="400"
                    height="300"
                    className="h-full w-full object-cover brightness-100 contrast-[1.03] transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  {localized.badge && (
                    <span className="absolute left-4 top-4 rounded-full bg-[#333333]/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                      {localized.badge}
                    </span>
                  )}
                  <span className="absolute bottom-4 right-4 rounded-full bg-white/95 px-3.5 py-1.5 text-sm font-extrabold text-[#333333] shadow-md backdrop-blur-sm">
                    {item.price} {lang === 'am' ? 'ብር' : 'ETB'}
                  </span>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-block rounded-full bg-[#8BC53F]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#5b8722]">
                      {localized.category}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold text-[#333333] transition-colors group-hover:text-[#74ab2c]">
                    {localized.name}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#333333]/75">
                    {localized.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-[#333333]/8 pt-4">
                    <span className="text-lg font-extrabold text-[#333333]">
                      {item.price} {lang === 'am' ? 'ብር' : 'ETB'}
                    </span>
                    <button
                      type="button"
                      onClick={() => onReserveDish(localized.name)}
                      className="cursor-pointer rounded-full bg-[#333333]/5 px-4 py-2 text-xs font-bold text-[#333333] transition-colors duration-200 hover:bg-[#8BC53F] hover:text-white"
                    >
                      {t.menu.bookDish}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
