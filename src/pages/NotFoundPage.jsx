import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { SCHOOL_INFO } from '../data/schoolData';
import SectionDissolve from '../components/SectionDissolve';

export default function NotFoundPage() {
  usePageMeta(
    `Page Not Found | ${SCHOOL_INFO.name}`,
    `The page you are looking for does not exist. Return to the ${SCHOOL_INFO.name} home page.`
  );

  return (
    <div className="min-h-[70vh] flex items-center justify-center pt-32 pb-20 px-6 sm:px-8 bg-[#F3ECDD]">
      <div className="max-w-xl mx-auto text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#E9DCC2] border border-[#131E18]/10 text-[#C9A876] text-xs font-sans uppercase tracking-[0.24em] font-semibold rounded-full">
          <span>Error 404</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#131E18] font-normal tracking-tight">
          Page Not Found
        </h1>

        <p className="text-base sm:text-lg text-[#131E18]/75 font-sans leading-relaxed">
          The requested page could not be located. Please check the URL or return to our homepage to explore {SCHOOL_INFO.name}.
        </p>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="btn-primary"
          >
            <span>Return to Homepage</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#C9A876]" />
          </Link>
          <Link
            to="/admissions"
            className="btn-secondary"
          >
            <span>Admissions</span>
          </Link>
        </div>
      </div>
      <SectionDissolve from="base" to="muted" />
    </div>
  );
}
