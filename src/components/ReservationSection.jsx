import { CalendarCheck, Clock, MapPin } from 'lucide-react';

export default function ReservationSection({ t, onOpenReservation }) {
  return (
    <section
      id="reservation"
      className="relative overflow-hidden bg-[#333333] py-20 text-white sm:py-28"
    >
      {/* Subtle Decorative Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-0 h-96 w-96 rounded-full bg-[#8BC53F]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-[#8BC53F]/10 blur-3xl"
      />

      <div className="reservation-box relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#8BC53F]/40 bg-[#8BC53F]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#a6de5c]">
          <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
          {t.reservation.eyebrow}
        </span>

        <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
          {t.reservation.title}
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
          {t.reservation.description}
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            type="button"
            onClick={onOpenReservation}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#8BC53F] px-9 py-4 text-base font-bold text-white shadow-[0_12px_32px_rgba(139,197,63,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#74ab2c] hover:shadow-[0_16px_38px_rgba(139,197,63,0.55)]"
          >
            <CalendarCheck className="h-5 w-5" aria-hidden="true" />
            {t.reservation.cta}
          </button>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-white/75">
          <span className="inline-flex items-center gap-2">
            <Clock className="h-4 w-4 text-[#8BC53F]" aria-hidden="true" />
            {t.reservation.openDaily}
          </span>
          <span className="hidden h-4 w-px bg-white/20 sm:inline-block" aria-hidden="true" />
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 text-[#8BC53F]" aria-hidden="true" />
            {t.reservation.address}
          </span>
        </div>
      </div>
    </section>
  );
}
