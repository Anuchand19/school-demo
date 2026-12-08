import React from 'react';
import { Link } from 'react-router-dom';
import PageIntro from '../components/PageIntro';
import ImageGallery from '../components/ImageGallery';
import { usePageMeta } from '../hooks/usePageMeta';
import { IMAGES, RJ_GALLERY_IMAGES } from '../data/images';
import { SCHOOL_INFO } from '../data/schoolData';
import SectionDissolve from '../components/SectionDissolve';

/* Instagram logo — just the white camera glyph, no coloured background behind it */
function InstagramBadge({ href, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="absolute right-2.5 top-2.5 z-10 block h-7 w-7 transition-transform duration-200 hover:scale-110"
      style={{ filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.65))' }}
    >
      <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden="true">
        <rect x="2.8" y="2.8" width="18.4" height="18.4" rx="5.2" stroke="white" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4.1" stroke="white" strokeWidth="1.8" />
        <circle cx="17.3" cy="6.7" r="1.25" fill="white" />
      </svg>
    </a>
  );
}

export default function GalleryPage() {
  usePageMeta(
    "Campus & Community Gallery | R.J School",
    "Explore the photographic archive of R.J School—capturing our architecture, learning studios, sports, and celebrations."
  );

  return (
    <div className="bg-[#F3ECDD]">
      {/* Visual Page Introduction */}
      <PageIntro
        label="PHOTOGRAPHIC ARCHIVE"
        title="Life & Spaces at R.J"
        description="A visual journey across our classrooms, grounds, performances, sports ground, and vibrant community traditions."
        imageSrc={IMAGES.campusBuilding}
        imageAlt="R.J school cultural dance performance on stage"
        imageCaption="Cultural Performance · R.J School"
      />

      {/* Official Editorial Image Gallery with Lightbox */}
      <ImageGallery
        images={RJ_GALLERY_IMAGES}
        title="Photographic Archive"
        subtitle="Moments, spaces, and community celebrations across R.J"
      />

      {/* School Videos — from the official R.J YouTube channel */}
      <section id="videos" className="py-16 sm:py-24 bg-[#F3ECDD]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-10 sm:mb-14">
            <span className="text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.28em] uppercase text-[#C9A876] block mb-1.5 sm:mb-2">
              WATCH R.J
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl text-[#131E18] font-normal tracking-tight">
              The school, on film
            </h2>
            <p className="text-sm sm:text-base text-[#131E18]/70 font-sans mt-2 sm:mt-3 leading-relaxed">
              Annual Day performances, the sports meet, Pongal and Onam celebrations — filmed by the school and shared on its official YouTube channel.{' '}
              <a href="https://youtube.com/@rjmhss" target="_blank" rel="noreferrer" className="text-[#C9A876] font-semibold hover:underline underline-offset-4">
                Watch on YouTube → @rjmhss
              </a>
            </p>
          </div>

          {/* Featured: 19th Annual Day, Part 1 */}
          <div className="mb-8 sm:mb-10">
            <div className="relative aspect-video w-full overflow-hidden border border-[#131E18]/10 rounded-2xl">
              <iframe
                title="R.J School 19th Annual Day — Kalakriti 2025-26, Part 1"
                src="https://www.youtube-nocookie.com/embed/qJKYTNfRqd4"
                className="absolute inset-0 w-full h-full border-0"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <p className="text-xs sm:text-sm text-[#131E18]/70 font-sans mt-3">
              <span className="text-[#C9A876] font-semibold uppercase tracking-[0.18em] text-[10px]">Featured · </span>
              19th Annual Day — Kalakriti 2025-26, Part 1
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              { id: 'gm0NmhdetN8', title: '19th Annual Day — Kalakriti 2025-26, Part 2' },
              { id: '9Ch6IDC3zqw', title: 'R.J Sports Meet 2024-25' },
              { id: 'vLPrqWck06g', title: 'Pongal Celebration 2024-25' },
              { id: 'NPowtoAxq9k', title: 'Onam Celebration 2026' },
              { id: 'pY4u8BEIAnY', title: 'Annual Report 2025-26' },
            ].map((video) => (
              <div key={video.id}>
                <div className="relative aspect-video w-full overflow-hidden border border-[#131E18]/10 rounded-2xl">
                  <iframe
                    title={video.title}
                    src={`https://www.youtube-nocookie.com/embed/${video.id}`}
                    className="absolute inset-0 w-full h-full border-0"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <p className="text-xs sm:text-sm text-[#131E18]/70 font-sans mt-3">{video.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <SectionDissolve from="base" to="muted" />

      {/* Instagram Reels — from the school's official Instagram */}
      <section id="reels" className="py-16 sm:py-24 bg-[#E9DCC2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-10 sm:mb-14">
            <span className="text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.28em] uppercase text-[#C9A876] block mb-1.5 sm:mb-2">
              REELS FROM R.J
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl text-[#131E18] font-normal tracking-tight">
              Life at R.J, in reels
            </h2>
            <p className="text-sm sm:text-base text-[#131E18]/70 font-sans mt-2 sm:mt-3 leading-relaxed">
              The school's latest reels — Chrysalis, sports day, Onam and admissions — playing right here, from its official Instagram.{' '}
              <a href="https://instagram.com/rjmhss07" target="_blank" rel="noreferrer" className="text-[#C9A876] font-semibold hover:underline underline-offset-4">
                Follow @rjmhss07 on Instagram →
              </a>
            </p>
          </div>

          {/* Reels as cards — one uniform card per reel: video on top, title and date below */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              { code: 'Df1xateMX0E', title: 'Chrysalis 2026', date: '17 Nov 2026' },
              { code: 'Dea43f-Mx7I', title: 'Pre-KG Admissions Open 2026–27', date: '12 Oct 2026' },
              { code: 'Ddniwoas9Ow', title: '20th Year Annual Sports Day — Day 1', date: '22 Sep 2026' },
              { code: 'Ddsvl1PM35z', title: '20th Year Annual Sports Day — Day 2', date: '24 Sep 2026' },
              { code: 'DcvhlfUMi7o', title: 'Onam Celebration 2026', date: '1 Sep 2026' },
            ].map((reel) => (
              <div key={reel.code} className="overflow-hidden border border-[#131E18]/10 bg-white rounded-2xl">
                <div className="relative aspect-video w-full overflow-hidden bg-black">
                  <video
                    src={`/videos/${reel.code}.mp4`}
                    poster={`/videos/posters/${reel.code}.jpg`}
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                  />
                  <InstagramBadge href={`https://www.instagram.com/reel/${reel.code}/`} label={`${reel.title} on Instagram`} />
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-sm sm:text-base font-sans font-medium text-[#131E18]">{reel.title}</p>
                  <p className="text-xs font-sans text-[#131E18]/50 mt-1">{reel.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Logical User Journey Next Step */}
      <section className="py-16 sm:py-24 bg-[#E9DCC2] text-center">
        <div className="max-w-2xl mx-auto px-5 sm:px-8 space-y-5">
          <span className="text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.28em] uppercase text-[#C9A876] block">
            VISIT OUR CAMPUS
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#131E18] font-normal">
            See the School in Session
          </h2>
          <p className="text-sm sm:text-base text-[#131E18]/75 font-sans leading-relaxed">
            Photographs offer a glimpse, but visiting our grounds in person conveys the authentic warmth, focus, and energy of our students.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
            <Link
              to="/admissions/visit"
              className="btn-primary"
            >
              <span>Schedule a Campus Visit</span>
              <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
            <Link
              to="/sports"
              className="btn-secondary"
            >
              Explore Sports Programme
            </Link>
          </div>
        </div>
      </section>
      <SectionDissolve from="muted" to="muted" />
    </div>
  );
}
