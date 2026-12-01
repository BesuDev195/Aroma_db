import { Leaf, Award, HeartHandshake, Play, ExternalLink } from 'lucide-react';

const HIGHLIGHT_ICONS = [Leaf, Award, HeartHandshake];
const TIKTOK_PROFILE_URL = 'https://www.tiktok.com/@aromarestaurantdb';

const REEL_VIDEOS = [
  { src: '/videos/aroma-reel.mp4', label: 'Aroma Kitchen #1' },
  { src: '/videos/aroma-tiktok-2.mp4', label: 'Aroma Kitchen #2' },
  { src: '/videos/aroma-tiktok-3.mp4', label: 'Aroma Kitchen #3' },
];

export default function AboutSection({ t }) {
  return (
    <section id="about" className="relative overflow-hidden bg-white/90 py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Left: 3 TikTok Videos Showcase from public/videos/ */}
        <div className="about-media relative lg:col-span-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-6 -left-6 h-44 w-44 rounded-3xl bg-[#8BC53F]/15 blur-xl"
          />

          <div className="grid grid-cols-3 items-center gap-3 sm:gap-4">
            {REEL_VIDEOS.map((video, idx) => (
              <div
                key={video.src}
                className={`relative overflow-hidden rounded-3xl border-2 border-white bg-[#1a1a1a] shadow-[0_20px_45px_rgba(51,51,51,0.18)] ${
                  idx === 1 ? 'sm:-translate-y-4' : ''
                }`}
              >
                <div className="relative aspect-[9/16] w-full overflow-hidden">
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-cover"
                  >
                    <source src={video.src} type="video/mp4" />
                  </video>

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

                  <div className="pointer-events-none absolute left-2.5 top-2.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#8BC53F] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
                      <Play className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                      TikTok
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Caption / Link Bar */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#333333]/10 bg-[#FAFAFA] px-5 py-3.5 shadow-sm">
            <div>
              <p className="text-sm font-bold text-[#333333]">{t.about.reelTitle}</p>
              <p className="text-xs text-[#333333]/70">{t.about.reelSubtitle}</p>
            </div>
            <a
              href={TIKTOK_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#333333] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#8BC53F]"
            >
              <span>@aromarestaurantdb</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right: Story & Highlights */}
        <div className="about-content lg:col-span-6">
          <span className="inline-block rounded-full bg-[#8BC53F]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#5b8722]">
            {t.about.eyebrow}
          </span>

          <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-[#333333] sm:text-4xl lg:text-5xl">
            {t.about.title}
          </h2>

          <p className="mt-5 text-base leading-relaxed text-[#333333]/80 sm:text-lg">
            {t.about.description}
          </p>

          <div className="mt-8 space-y-5">
            {t.about.highlights.map(({ title, description }, index) => {
              const Icon = HIGHLIGHT_ICONS[index] || Leaf;
              return (
                <div
                  key={title}
                  className="flex items-start gap-4 rounded-2xl border border-[#333333]/8 bg-[#FAFAFA] p-4 transition-colors duration-200 hover:border-[#8BC53F]/40"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#8BC53F]/15 text-[#679a26]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#333333]">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#333333]/75">{description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
