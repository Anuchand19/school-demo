import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageIntro from '../components/PageIntro';
import { usePageMeta } from '../hooks/usePageMeta';
import { INSTITUTIONAL_VALUES, LEADERSHIP_TEAM, SCHOOL_INFO, SCHOOL_LEADERSHIP } from '../data/schoolData';
import { IMAGES } from '../data/images';
import SectionDissolve from '../components/SectionDissolve';

export default function AboutPage() {
  usePageMeta(
    "About R.J | Excellence Through Education",
    "At R.J, academic development, creative exploration, character and personal growth come together in one cohesive learning experience."
  );

  // Vertical interactive list state for OUR VALUES
  const [activeValueIndex, setActiveValueIndex] = useState(0);
  const activeValue = INSTITUTIONAL_VALUES[activeValueIndex];

  return (
    <div className="bg-[#F3ECDD]">
      {/* Visual Page Introduction */}
      <PageIntro
        label="ABOUT R.J"
        title="Education built around the whole student."
        description="At R.J, academic development, creative exploration, character and personal growth come together in one cohesive learning experience."
        imageSrc={IMAGES.aboutHero}
        imageAlt={`${SCHOOL_INFO.name} Campus and Community`}
        imageCaption="Covered Pavilion & Playground · Coimbatore, Tamil Nadu"
      />

      {/* 01 OUR STORY: Large Image + Story */}
      <section className="py-16 sm:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start">
            
            <div className="lg:col-span-5 space-y-2.5 sm:space-y-3">
              <span className="text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.28em] uppercase text-[#C9A876] block">
                01 — OUR STORY
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#131E18] font-normal leading-tight">
                Founded with a simple idea.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-4 sm:space-y-6 text-sm sm:text-base text-[#131E18]/80 font-sans leading-relaxed">
              <p>
                R.J Matriculation Higher Secondary School was founded in 2007 in Vilankurichi, Coimbatore, by R. Jayalakshmi. It marked its 20th year in 2026, and today serves students from Pre-KG to Std XII as a private, recognised, co-educational school under the Tamil Nadu State Board.
              </p>
              <p>
                Located at 15, Villankurichi Road, our campus brings together multi-storey buildings, courtyards and gardens — a calm environment where children feel secure taking creative and intellectual risks.
              </p>
              <p>
                Rather than treating education solely as preparation for examinations, our teachers guide students to develop genuine curiosity, clear communication, and the practical confidence to solve real-world problems.
              </p>
            </div>

          </div>

          {/* Documentary Image: Preserves exact native ratio with zero crop or over-enlargement */}
          <div className="mt-10 sm:mt-16 relative max-w-4xl mx-auto overflow-hidden aspect-[16/9] rounded-3xl">
            <img
              src={IMAGES.aboutCampusArch}
              alt="R.J school playground and campus grounds from above"
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <div className="caption-pill absolute bottom-3 left-3 sm:bottom-4 sm:left-4 z-20 bg-[#131E18]/85 backdrop-blur-md text-white/90 border border-white/10">
              School Grounds & Gardens
            </div>
          </div>
        </div>
      </section>
      <SectionDissolve from="base" to="muted" />

      {/* 02 OUR PHILOSOPHY: Large Editorial Statement */}
      <section className="py-16 sm:py-24 lg:py-32 bg-[#E9DCC2] text-center">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-6 sm:space-y-8">
          <span className="text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.3em] uppercase text-[#C9A876] block">
            02 — OUR PHILOSOPHY
          </span>
          <blockquote className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#131E18] font-normal leading-[1.25] tracking-tight">
            “Learning should give students the confidence to ask better questions, explore their interests and contribute meaningfully to the world around them.”
          </blockquote>
          <p className="text-xs sm:text-sm text-[#131E18]/60 font-sans uppercase tracking-[0.24em] pt-2 sm:pt-4">
            The Educational Core
          </p>
        </div>
      </section>
      <SectionDissolve from="muted" to="base" />

      {/* 03 OUR VALUES: Vertical Interactive List */}
      <section className="py-16 sm:py-24 lg:py-32 bg-[#F3ECDD]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          
          <div className="max-w-2xl mb-10 sm:mb-16">
            <span className="text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.28em] uppercase text-[#C9A876] block mb-1.5 sm:mb-2">
              03 — OUR VALUES
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl text-[#131E18] font-normal tracking-tight">
              Principles that guide our daily life
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
            
            {/* Vertical Interactive List */}
            <div className="lg:col-span-5 divide-y divide-[#131E18]/15 border-y border-[#131E18]/15">
              {INSTITUTIONAL_VALUES.map((val, idx) => {
                const isActive = activeValueIndex === idx;
                return (
                  <button
                    key={val.id}
                    onClick={() => setActiveValueIndex(idx)}
                    className={`w-full text-left py-4 sm:py-6 px-4 sm:px-6 transition-all duration-200 cursor-pointer min-h-[44px] flex items-center justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A876] ${
                      isActive ? 'bg-[#E9DCC2] pl-6 sm:pl-8' : 'hover:bg-[#E9DCC2]/40'
                    }`}
                  >
                    <div className="flex items-baseline gap-3.5 sm:gap-4">
                      <span className={`font-serif text-xl sm:text-2xl ${isActive ? 'text-[#C9A876]' : 'text-[#131E18]/30'}`}>
                        {val.short}
                      </span>
                      <span className="font-serif text-xl sm:text-2xl text-[#131E18] font-normal">
                        {val.name}
                      </span>
                    </div>

                    <ArrowRight className={`w-4 h-4 transition-all ${
                      isActive ? 'text-[#C9A876] translate-x-1 opacity-100' : 'text-[#131E18]/20 opacity-0'
                    }`} />
                  </button>
                );
              })}
            </div>

            {/* Dynamic Value Explanation Panel */}
            <div key={activeValue.id} className="lg:col-span-7 bg-[#E9DCC2] p-6 sm:p-10 lg:p-12 border border-[#131E18]/10 space-y-4 sm:space-y-6 animate-page-enter rounded-3xl">
              <div className="flex items-center justify-between border-b border-[#131E18]/10 pb-3 sm:pb-4">
                <span className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#C9A876] font-semibold font-sans">
                  VALUE {activeValue.short} · {activeValue.name.toUpperCase()}
                </span>
                <span className="text-xs font-sans text-[#131E18]/50">
                  Guiding Tenet
                </span>
              </div>

              <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl text-[#131E18] font-normal">
                {activeValue.tagline}
              </h3>

              <p className="text-sm sm:text-base text-[#131E18]/80 font-sans leading-relaxed">
                {activeValue.description}
              </p>

              <blockquote className="text-xs sm:text-sm font-serif italic text-[#131E18]/70 border-l-2 border-[#C9A876] pl-4 pt-1">
                “{activeValue.quote}”
              </blockquote>
            </div>

          </div>

        </div>
      </section>

      {/* 04 LEADERSHIP: The people who lead R.J */}
      <section className="py-16 sm:py-24 lg:py-32 bg-[#F3ECDD]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

          <div className="max-w-2xl mb-10 sm:mb-16">
            <span className="text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.28em] uppercase text-[#C9A876] block mb-1.5 sm:mb-2">
              04 — LEADERSHIP
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl text-[#131E18] font-normal tracking-tight">
              The people who lead R.J
            </h2>
            <p className="text-sm sm:text-base text-[#131E18]/70 font-sans mt-2 sm:mt-3 leading-relaxed">
              The founder, principal and secretary who guide the school — its vision, its classrooms and its everyday running.
            </p>
          </div>

          {/* Leadership Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-8">
            {SCHOOL_LEADERSHIP.map((person) => (
              <div key={person.name} className="space-y-4 border-t border-[#131E18]/15 pt-5 sm:pt-6">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden bg-[#E9DCC2] border border-[#131E18]/10 flex items-center justify-center">
                  {person.image ? (
                    <img
                      src={person.image}
                      alt={person.name}
                      className="w-full h-full object-cover"
                      style={{ objectPosition: 'center 30%' }}
                      loading="lazy"
                    />
                  ) : (
                    <span className="font-serif text-2xl sm:text-3xl text-[#C9A876]">
                      {person.initials}
                    </span>
                  )}
                </div>
                <div>
                  <h4 className="font-serif text-lg sm:text-xl text-[#131E18] font-normal">
                    {person.name}
                  </h4>
                  <div className="text-xs uppercase tracking-wider text-[#C9A876] font-sans font-medium mt-0.5">
                    {person.role}
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[#131E18]/75 font-sans leading-relaxed">
                  {person.bio}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 05 TEACHING FACULTY: Faculty Teams Across Every Stage */}
      <section className="py-16 sm:py-24 lg:py-32 bg-[#F3ECDD]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

          <div className="max-w-2xl mb-10 sm:mb-16">
            <span className="text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.28em] uppercase text-[#C9A876] block mb-1.5 sm:mb-2">
              05 — TEACHING FACULTY
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl text-[#131E18] font-normal tracking-tight">
              Educators across every stage of learning
            </h2>
            <p className="text-sm sm:text-base text-[#131E18]/70 font-sans mt-2 sm:mt-3 leading-relaxed">
              Experienced educators and subject specialists guide students from Pre-KG through Std XII — in the classroom, on the stage and on the sports ground.
            </p>
          </div>

          {/* Faculty Teams */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {LEADERSHIP_TEAM.map((leader, idx) => (
              <div key={idx} className="space-y-3 sm:space-y-4 border-t border-[#131E18]/15 pt-5 sm:pt-6">
                <div className="aspect-[4/3] overflow-hidden flex items-center justify-center rounded-2xl">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-full object-cover filter brightness-[0.98]"
                    style={{ imageRendering: 'auto' }}
                    loading="lazy"
                  />
                </div>
                <div>
                  <h4 className="font-serif text-lg sm:text-xl text-[#131E18] font-normal">
                    {leader.name}
                  </h4>
                  <div className="text-xs uppercase tracking-wider text-[#C9A876] font-sans font-medium mt-0.5">
                    {leader.role}
                  </div>
                  <div className="text-[11px] text-[#131E18]/60 font-sans mt-0.5">
                    {leader.degrees}
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[#131E18]/75 font-sans leading-relaxed">
                  {leader.bio}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>
      <SectionDissolve from="base" to="muted" />

      {/* 06 OUR COMMUNITY */}
      <section className="py-16 sm:py-24 lg:py-32 bg-[#E9DCC2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          
          <div className="max-w-2xl mb-10 sm:mb-16">
            <span className="text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.28em] uppercase text-[#C9A876] block mb-1.5 sm:mb-2">
              06 — OUR COMMUNITY
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl text-[#131E18] font-normal tracking-tight">
              Students, teachers and families working together
            </h2>
            <p className="text-sm sm:text-base text-[#131E18]/70 font-sans mt-2 sm:mt-3 leading-relaxed">
              Our school brings together an engaged community of learners, educators and parents who share a common commitment to curiosity, character and mutual respect.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="space-y-2.5 sm:space-y-3">
              <div className="aspect-[4/3] overflow-hidden bg-[#131E18] flex items-center justify-center rounded-2xl">
                <img
                  src={IMAGES.aboutFounders}
                  alt="R.J school faculty and staff community"
                  className="w-full h-full object-cover filter brightness-[0.98]"
                  style={{ imageRendering: 'auto' }}
                  loading="lazy"
                />
              </div>
              <h4 className="font-serif text-lg sm:text-xl text-[#131E18]">Faculty Mentors</h4>
              <p className="text-xs sm:text-sm text-[#131E18]/70 font-sans leading-relaxed">
                Dedicated educators who know their students well, encouraging independent thinking, clear reasoning, and kind collaboration.
              </p>
            </div>

            <div className="space-y-2.5 sm:space-y-3">
              <div className="aspect-[4/3] overflow-hidden bg-[#131E18] flex items-center justify-center rounded-2xl">
                <img
                  src={IMAGES.academicsSeminar}
                  alt="R.J classroom session and learners"
                  className="w-full h-full object-cover filter brightness-[0.98]"
                  style={{ imageRendering: 'auto' }}
                  loading="lazy"
                />
              </div>
              <h4 className="font-serif text-lg sm:text-xl text-[#131E18]">Curious Learners</h4>
              <p className="text-xs sm:text-sm text-[#131E18]/70 font-sans leading-relaxed">
                Students from Pre-KG to Std XII who are encouraged to ask questions, explore diverse subjects, and learn through practical experience.
              </p>
            </div>

            <div className="space-y-2.5 sm:space-y-3">
              <div className="aspect-[4/3] overflow-hidden bg-[#131E18] flex items-center justify-center rounded-2xl">
                <img
                  src={IMAGES.admissionsWalk}
                  alt="R.J school campus entrance with arch and green hedge"
                  className="w-full h-full object-cover filter brightness-[0.98]"
                  style={{ imageRendering: 'auto' }}
                  loading="lazy"
                />
              </div>
              <h4 className="font-serif text-lg sm:text-xl text-[#131E18]">Engaged Families</h4>
              <p className="text-xs sm:text-sm text-[#131E18]/70 font-sans leading-relaxed">
                Parents who actively partner with the school through dialogues, school events, and supportive community initiatives.
              </p>
            </div>
          </div>

        </div>
      </section>
      <SectionDissolve from="muted" to="base" />

      {/* End with "Discover R.J" CTA */}
      <section className="py-16 sm:py-24 lg:py-32 bg-[#F3ECDD] text-center">
        <div className="max-w-2xl mx-auto px-5 sm:px-8 space-y-5 sm:space-y-6">
          <span className="text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.28em] uppercase text-[#C9A876] block">
            NEXT STEPS
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl text-[#131E18] font-normal">
            Discover R.J
          </h2>
          <p className="text-sm sm:text-base text-[#131E18]/75 font-sans leading-relaxed">
            The best way to understand our ethos is to experience a morning seminar in session. We welcome you to arrange a personal visit to R.J.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4">
            <Link
              to="/admissions/visit"
              className="btn-primary"
            >
              <span>Book a Visit</span>
              <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
            <Link
              to="/academics"
              className="btn-secondary"
            >
              Explore Academics
            </Link>
          </div>
        </div>
      </section>
      <SectionDissolve from="base" to="muted" />
    </div>
  );
}
