import { useState } from 'react';
import { Star, Quote, MessageSquarePlus, CheckCircle2, Utensils, Trash2, AlertCircle } from 'lucide-react';
import { MENU_ITEMS } from '../data/menuData';

const hasHtmlTags = (value) => /<[^>]*>/g.test(value);

export default function TestimonialsSection({ lang, t }) {
  const [customReviews, setCustomReviews] = useState([]);
  const [name, setName] = useState('');
  const [dish, setDish] = useState(MENU_ITEMS[0][lang].name);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const allReviews = [...customReviews, ...t.testimonials.items];

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanComment = comment.trim();
    if (!cleanName || !cleanComment) return;

    if (hasHtmlTags(cleanName) || hasHtmlTags(cleanComment)) {
      setErrorMsg(
        lang === 'am'
          ? 'HTML ወይም script መለያዎች አይፈቀዱም። እባክዎ ጽሑፍ ብቻ ያስገቡ።'
          : 'HTML or script tags are not allowed. Please enter plain text only.'
      );
      return;
    }

    setErrorMsg('');
    setCustomReviews((prev) => [
      {
        id: `custom-${Date.now()}`,
        isCustom: true,
        name: cleanName,
        role: lang === 'am' ? 'የአሮማ እንግዳ' : 'Aroma Guest',
        rating: Number(rating),
        dish,
        comment: cleanComment,
      },
      ...prev,
    ]);

    setName('');
    setComment('');
    setRating(5);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const handleDeleteReview = (id) => {
    setCustomReviews((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <section
      id="reviews"
      className="relative overflow-hidden border-t border-[#333333]/6 bg-[#FAF9F6]/90 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#8BC53F]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#5b8722]">
            <Star className="h-3.5 w-3.5 fill-current text-[#8BC53F]" aria-hidden="true" />
            {t.testimonials.eyebrow}
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#333333] sm:text-4xl lg:text-5xl">
            {t.testimonials.title}
          </h2>
          <p className="mt-4 text-base text-[#333333]/75 sm:text-lg">
            {t.testimonials.subtitle}
          </p>
        </div>

        {/* Guest Reviews Grid */}
        <div className="reviews-grid mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {allReviews.map((review) => (
            <article
              key={review.id}
              className="review-card flex flex-col justify-between rounded-3xl border border-[#333333]/8 bg-white p-7 shadow-[0_10px_30px_rgba(51,51,51,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#8BC53F]/45 hover:shadow-[0_18px_40px_rgba(51,51,51,0.09)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex text-[#8BC53F]" aria-label={`${review.rating} out of 5 stars`}>
                    {[...Array(review.rating)].map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    {review.isCustom && (
                      <button
                        type="button"
                        onClick={() => handleDeleteReview(review.id)}
                        aria-label={`Remove comment by ${review.name}`}
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#333333]/45 transition-colors hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                    <Quote className="h-6 w-6 text-[#8BC53F]/30" aria-hidden="true" />
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#333333]/85 sm:text-base">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-[#333333]/8 pt-4">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#8BC53F]/15 px-3 py-1 text-[11px] font-bold text-[#5b8722]">
                  <Utensils className="h-3 w-3" aria-hidden="true" />
                  <span>
                    {t.testimonials.recommendedLabel}: {review.dish}
                  </span>
                </div>
                <p className="mt-3 text-sm font-bold text-[#333333]">{review.name}</p>
                <p className="text-xs text-[#333333]/60">{review.role}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Leave a Food Comment & Recommendation Form */}
        <div className="mx-auto mt-14 max-w-3xl rounded-3xl border border-[#333333]/10 bg-white p-6 shadow-[0_14px_40px_rgba(51,51,51,0.06)] sm:p-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#8BC53F]/15 text-[#679a26]">
              <MessageSquarePlus className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#333333] sm:text-2xl">
              {t.testimonials.formTitle}
            </h3>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="mt-4 flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{errorMsg}</span>
            </div>
          )}

          {submitted && (
            <div
              role="status"
              className="mt-4 flex items-center gap-2 rounded-2xl border border-[#8BC53F]/40 bg-[#8BC53F]/10 px-4 py-3 text-sm font-semibold text-[#4e7a18]"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.testimonials.thankYou}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="rev-name"
                  className="block text-xs font-bold uppercase tracking-wider text-[#333333]/80"
                >
                  {t.testimonials.nameLabel}
                </label>
                <input
                  id="rev-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.testimonials.namePlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-[#333333]/15 bg-[#FAFAFA] px-4 py-2.5 text-sm text-[#333333] focus:border-[#8BC53F] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="rev-dish"
                  className="block text-xs font-bold uppercase tracking-wider text-[#333333]/80"
                >
                  {t.testimonials.dishLabel}
                </label>
                <select
                  id="rev-dish"
                  value={dish}
                  onChange={(e) => setDish(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#333333]/15 bg-[#FAFAFA] px-3 py-2.5 text-sm text-[#333333] focus:border-[#8BC53F] focus:bg-white focus:outline-none"
                >
                  {MENU_ITEMS.map((item) => (
                    <option key={item.id} value={item[lang].name}>
                      {item[lang].name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="rev-rating"
                  className="block text-xs font-bold uppercase tracking-wider text-[#333333]/80"
                >
                  {t.testimonials.ratingLabel}
                </label>
                <select
                  id="rev-rating"
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-xl border border-[#333333]/15 bg-[#FAFAFA] px-3 py-2.5 text-sm text-[#333333] focus:border-[#8BC53F] focus:bg-white focus:outline-none"
                >
                  <option value={5}>5 ★</option>
                  <option value={4}>4 ★</option>
                  <option value={3}>3 ★</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="rev-comment"
                className="block text-xs font-bold uppercase tracking-wider text-[#333333]/80"
              >
                {t.testimonials.commentLabel}
              </label>
              <textarea
                id="rev-comment"
                rows="3"
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={t.testimonials.commentPlaceholder}
                className="mt-1.5 w-full rounded-xl border border-[#333333]/15 bg-[#FAFAFA] px-4 py-2.5 text-sm text-[#333333] focus:border-[#8BC53F] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="cursor-pointer rounded-full bg-[#8BC53F] px-7 py-3 text-sm font-bold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#74ab2c]"
              >
                {t.testimonials.submit}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
