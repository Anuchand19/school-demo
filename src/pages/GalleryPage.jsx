import React from 'react';
import { Link } from 'react-router-dom';
import PageIntro from '../components/PageIntro';
import ImageGallery from '../components/ImageGallery';
import { usePageMeta } from '../hooks/usePageMeta';
import { IMAGES, RJ_GALLERY_IMAGES } from '../data/images';
import { SCHOOL_INFO } from '../data/schoolData';

export default function GalleryPage() {
  usePageMeta(
    "Campus & Community Gallery | R.J School",
    "Explore the photographic archive of R.J School—capturing our architecture, learning studios, sports, and celebrations."
  );

  return (
    <div className="bg-[#FAF8F5]">
      {/* Visual Page Introduction */}
      <PageIntro
        label="PHOTOGRAPHIC ARCHIVE"
        title="Life & Spaces at R.J"
        description="A visual journey across our classrooms, grounds, performances, sports ground, and vibrant community traditions."
        imageSrc={IMAGES.campusBuilding}
        imageAlt={`${SCHOOL_INFO.name} School Campus and Community`}
        imageCaption={`Main Academic Campus · ${SCHOOL_INFO.locationBadge}`}
      />

      {/* Official Editorial Image Gallery with Lightbox */}
      <ImageGallery
        images={RJ_GALLERY_IMAGES}
        title="Photographic Archive"
        subtitle="Moments, spaces, and community celebrations across R.J"
      />

      {/* School Videos — from the official R.J YouTube channel */}
      <section id="videos" className="py-16 sm:py-24 bg-[#FAF8F5] border-t border-[#131E18]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-10 sm:mb-14">
            <span className="text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.28em] uppercase text-[#C59A3F] block mb-1.5 sm:mb-2">
              WATCH R.J
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl text-[#131E18] font-normal tracking-tight">
              The school, on film
            </h2>
            <p className="text-sm sm:text-base text-[#131E18]/70 font-sans mt-2 sm:mt-3 leading-relaxed">
              Annual Day performances, the sports meet, Pongal and Onam celebrations — filmed by the school and shared on its official YouTube channel.{' '}
              <a href="https://youtube.com/@rjmhss" target="_blank" rel="noreferrer" className="text-[#C59A3F] font-semibold hover:underline underline-offset-4">
                Watch on YouTube → @rjmhss
              </a>
            </p>
          </div>

          {/* Featured: 19th Annual Day, Part 1 */}
          <div className="mb-8 sm:mb-10">
            <div className="relative aspect-video w-full overflow-hidden border border-[#131E18]/10">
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
              <span className="text-[#C59A3F] font-semibold uppercase tracking-[0.18em] text-[10px]">Featured · </span>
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
                <div className="relative aspect-video w-full overflow-hidden border border-[#131E18]/10">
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

      {/* Instagram Reels — from the school's official Instagram */}
      <section id="reels" className="py-16 sm:py-24 bg-[#F5F2EA] border-t border-[#131E18]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-10 sm:mb-14">
            <span className="text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.28em] uppercase text-[#C59A3F] block mb-1.5 sm:mb-2">
              REELS FROM R.J
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl text-[#131E18] font-normal tracking-tight">
              Life at R.J, in reels
            </h2>
            <p className="text-sm sm:text-base text-[#131E18]/70 font-sans mt-2 sm:mt-3 leading-relaxed">
              The school's latest reels — Chrysalis, sports day, Onam, Vijayadashami and admissions — playing right here, from its official Instagram.{' '}
              <a href="https://instagram.com/rjmhss07" target="_blank" rel="noreferrer" className="text-[#C59A3F] font-semibold hover:underline underline-offset-4">
                Follow @rjmhss07 on Instagram →
              </a>
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              { code: 'Df1xateMX0E', title: 'Chrysalis 2026', aspect: 'aspect-video' },
              { code: 'DewSnIWMORA', title: 'Vijayadashami Celebration 2026', aspect: 'aspect-video' },
              { code: 'Dea43f-Mx7I', title: 'Pre-KG Admissions Open 2026–27', aspect: 'aspect-[9/16]' },
              { code: 'Ddniwoas9Ow', title: '20th Year Annual Sports Day — Day 1', aspect: 'aspect-video' },
              { code: 'Ddsvl1PM35z', title: '20th Year Annual Sports Day — Day 2', aspect: 'aspect-video' },
              { code: 'DcvhlfUMi7o', title: 'Onam Celebration 2026', aspect: 'aspect-video' },
            ].map((reel) => (
              <div key={reel.code} className="max-w-[340px] w-full mx-auto">
                {/* Cropped embed: only the video itself shows, like a reel — the embed's profile header and like/comment footer are clipped away */}
                <div className={`relative ${reel.aspect} w-full overflow-hidden border border-[#131E18]/10 bg-black`}>
                  <iframe
                    title={`${reel.title} — R.J School Instagram reel`}
                    src={`https://www.instagram.com/reel/${reel.code}/embed/`}
                    className="absolute left-0 w-full border-0"
                    style={{ top: -54, height: 900 }}
                    loading="lazy"
                    scrolling="no"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <p className="text-xs sm:text-sm text-[#131E18]/70 font-sans mt-3 text-center">{reel.title}</p>
                <p className="text-center mt-1">
                  <a href={`https://www.instagram.com/reel/${reel.code}/`} target="_blank" rel="noreferrer" className="text-[11px] font-sans font-semibold tracking-[0.14em] uppercase text-[#C59A3F] hover:underline underline-offset-4">
                    Watch on Instagram →
                  </a>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Logical User Journey Next Step */}
      <section className="py-16 sm:py-24 bg-[#F5F2EA] text-center border-t border-[#131E18]/10">
        <div className="max-w-2xl mx-auto px-5 sm:px-8 space-y-5">
          <span className="text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.28em] uppercase text-[#C59A3F] block">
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
    </div>
  );
}
