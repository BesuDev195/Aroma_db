import { ArrowRight, CalendarCheck, Sparkles, Star } from 'lucide-react';

export default function Hero({ t, onOpenReservation }) {
  return (
    <section
      id="home"
      className="relative overflow-visible pb-16 pt-8 sm:pb-24 sm:pt-12 lg:min-h-[86vh] lg:pb-20 lg:pt-14"
    >
      {/* Subtle decorative background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#8BC53F]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#8BC53F]/8 blur-3xl"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left Column: Copy & CTAs */}
        <div className="hero-content relative z-10 lg:col-span-5">
          <div className="hero-stagger mb-5 inline-flex items-center gap-2 rounded-full border border-[#8BC53F]/30 bg-[#8BC53F]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#5b8722]">
            <Sparkles className="h-3.5 w-3.5 text-[#8BC53F]" aria-hidden="true" />
            {t.hero.badge}
          </div>

          <h1 className="hero-stagger font-display text-4xl font-bold leading-[1.14] tracking-tight text-[#333333] sm:text-5xl lg:text-[3.4rem]">
            {t.hero.titleStart}{' '}
            <span className="relative inline-block text-[#8BC53F]">
              {t.hero.titleAccent}
              <svg
                aria-hidden="true"
                viewBox="0 0 286 14"
                fill="none"
                className="absolute -bottom-2 left-0 w-full text-[#8BC53F]/40"
              >
                <path
                  d="M2 10.5C68 3.5 184 -1.5 284 8.5"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="hero-stagger mt-5 max-w-xl text-base leading-relaxed text-[#333333]/80 sm:text-lg">
            {t.hero.description}
          </p>

          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#333333] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1f1f1f] hover:shadow-xl"
            >
              {t.hero.ctaMenu}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={onOpenReservation}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#8BC53F] px-7 py-3.5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(139,197,63,0.38)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#74ab2c] hover:shadow-[0_12px_28px_rgba(139,197,63,0.48)]"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              {t.hero.ctaReserve}
            </button>
          </div>

          {/* Trust / Quick Highlight Strip */}
          <div className="hero-stagger mt-9 flex flex-wrap items-center gap-5 border-t border-[#333333]/10 pt-5">
            <div className="flex items-center gap-2">
              <div className="flex text-[#8BC53F]" aria-label="Rated 4.9 out of 5 stars">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <span className="text-sm font-bold text-[#333333]">4.9</span>
              <span className="text-xs text-[#333333]/65">{t.hero.reviews}</span>
            </div>
            <div className="h-4 w-px bg-[#333333]/15" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-wider text-[#333333]/70">
              {t.hero.farmFresh}
            </p>
          </div>
        </div>

        {/* Right Column: 3 Overlaid Images (Banner + Burger + Pizza) */}
        <div className="relative flex min-h-[420px] items-center justify-center sm:min-h-[500px] lg:col-span-7">
          {/* Soft Circular Backdrop */}
          <div
            aria-hidden="true"
            className="hero-backdrop-ring absolute h-[320px] w-[320px] rounded-full bg-gradient-to-br from-[#8BC53F]/20 via-[#8BC53F]/8 to-transparent sm:h-[430px] sm:w-[430px] lg:h-[470px] lg:w-[470px]"
          />

          <div className="hero-collage-stage relative z-20 w-full max-w-[540px] pb-8 pt-6">
            {/* Image 1: Cheesy Grilled Chicken Pasta (Back Layer) */}
            <div className="hero-layer-banner relative z-10 ml-auto w-[90%] overflow-hidden rounded-3xl border-4 border-white shadow-[0_24px_55px_rgba(51,51,51,0.22)]">
              <img
                src="/images/hero-pasta.png"
                alt="Aroma Cheesy Grilled Chicken Pasta"
                fetchPriority="high"
                width="624"
                height="340"
                className="h-56 w-full object-cover sm:h-64"
              />
            </div>

            {/* Image 2: Signature Beef Burger (Front Left-Center Overlay) */}
            <div className="hero-burger-wrapper hero-layer-burger relative z-20 -mt-14 w-[56%] sm:-mt-20 sm:w-[54%]">
              <img
                src="/images/burger.png"
                alt={t.hero.burgerTitle}
                width="360"
                height="360"
                className="hero-burger-img h-auto w-full rounded-3xl border-4 border-white object-cover shadow-[0_24px_50px_rgba(51,51,51,0.28)]"
              />

              {/* Floating House Signature Badge */}
              <div className="hero-badge-float absolute -bottom-4 left-3 rounded-2xl border border-[#333333]/10 bg-white/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#8BC53F]">
                  {t.hero.houseSignature}
                </p>
                <p className="text-xs font-extrabold text-[#333333] sm:text-sm">
                  {t.hero.burgerTitle}
                </p>
              </div>
            </div>

            {/* Image 3: Wood-Fired Pizza (Front Right Overlay) */}
            <div className="hero-layer-pizza absolute -bottom-2 right-0 z-30 w-[44%] overflow-hidden rounded-3xl border-4 border-white bg-white shadow-[0_22px_45px_rgba(51,51,51,0.24)] sm:bottom-2 sm:w-[42%]">
              <img
                src="/images/pizza.png"
                alt="Aroma Wood-Fired Cheese Pizza"
                width="280"
                height="180"
                className="h-32 w-full object-cover sm:h-40"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
