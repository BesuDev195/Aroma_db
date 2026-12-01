import { Tag, X } from 'lucide-react';

export default function SpecialOfferBanner({ discount, onDismiss }) {
  if (!discount?.active || !discount?.title) return null;

  return (
    <div className="relative z-50 bg-[#333333] px-4 py-2.5 text-center text-xs font-semibold text-white sm:text-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2.5 pr-8">
        <span className="inline-flex items-center gap-1 rounded-full bg-[#8BC53F] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-white">
          <Tag className="h-3 w-3" aria-hidden="true" />
          {discount.percent}% OFF
        </span>
        <span>{discount.title}</span>
        {discount.code && (
          <span className="hidden rounded-md border border-white/25 bg-white/10 px-2 py-0.5 font-mono text-xs font-bold text-[#a6de5c] sm:inline-block">
            {discount.code}
          </span>
        )}
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss special offer banner"
          className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
