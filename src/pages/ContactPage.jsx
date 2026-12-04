import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import PageIntro from '../components/PageIntro';
import { usePageMeta } from '../hooks/usePageMeta';
import { SCHOOL_INFO } from '../data/schoolData';
import { IMAGES } from '../data/images';

export default function ContactPage() {
  usePageMeta(
    "Contact | R.J",
    `Contact R.J in ${SCHOOL_INFO.location}. Schedule an advisory dialogue or submit an admission enquiry.`
  );

  const [formData, setFormData] = useState({
    parentName: '',
    studentName: '',
    email: '',
    phone: '',
    grade: 'Primary (Std I–V)',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs = {};
    if (!formData.parentName.trim()) {
      errs.parentName = 'Parent / Guardian Name is required';
    }
    if (!formData.studentName.trim()) {
      errs.studentName = 'Student Name is required';
    }
    if (!formData.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = 'Please enter a valid email address';
    }
    if (!formData.phone.trim()) {
      errs.phone = 'Phone number is required';
    } else if (formData.phone.trim().length < 7) {
      errs.phone = 'Please provide a complete contact number';
    }
    if (!formData.message.trim()) {
      errs.message = 'Please provide a message or inquiry details';
    }
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <div className="bg-[#FAF8F5]">
      {/* Visual Page Introduction */}
      <PageIntro
        label="CONTACT & VISIT"
        title="We welcome dialogue, questions, and personal visits."
        description={`Our campus is located at ${SCHOOL_INFO.fullAddress}. Connect directly with our admissions team and school administration.`}
        imageSrc={IMAGES.contactHero}
        imageAlt="R.J school playground from above"
        imageCaption={`School Playground & Campus Grounds · ${SCHOOL_INFO.locationBadge}`}
      />

      {/* Main Grid: Details + Polished Enquiry Form */}
      <section className="py-14 sm:py-20 lg:py-28 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 border-b border-[#131E18]/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Campus Information */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-8">
            <div className="space-y-2">
              <span className="text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.28em] uppercase text-[#C9A876] block">
                CAMPUS DETAILS
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#131E18] font-normal">
                Direct Communication
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#131E18]/80 font-sans leading-relaxed">
              <p className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C9A876] shrink-0 mt-1" />
                <span>{SCHOOL_INFO.fullAddress}</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#C9A876] shrink-0" />
                <a href={`tel:${SCHOOL_INFO.phone}`} className="hover:text-[#C9A876] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A876]">
                  {SCHOOL_INFO.phone}
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#C9A876] shrink-0" />
                <a href={`mailto:${SCHOOL_INFO.email}`} className="hover:text-[#C9A876] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A876]">
                  {SCHOOL_INFO.email}
                </a>
              </p>
            </div>

            {/* Small map card — tap to open in Google Maps */}
            <a
              href="https://www.google.com/maps/search/?api=1&query=R.J+Matriculation+Higher+Secondary+School+Vilankurichi+Coimbatore+641035"
              target="_blank"
              rel="noreferrer"
              className="group block border border-[#131E18]/15 bg-white shadow-sm overflow-hidden transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A876]"
            >
              <div className="relative">
                <img
                  src="/images/maps/rj-google-maps.jpg"
                  alt="Map showing R.J Matriculation Higher Secondary School on Villankurichi Road, Coimbatore"
                  className="w-full aspect-[4/3] object-cover"
                  loading="lazy"
                />
                <span className="caption-pill absolute left-3 top-3 bg-[#131E18] text-white">Find us on the map</span>
              </div>
              <div className="flex items-center justify-between gap-3 px-4 py-3">
                <span className="text-xs sm:text-sm font-sans text-[#131E18]">
                  R.J School · Vilankurichi, Coimbatore
                </span>
                <span className="flex items-center gap-1.5 text-[11px] font-sans font-semibold uppercase tracking-wider text-[#C9A876] whitespace-nowrap">
                  Open in Google Maps
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </div>
              <p className="px-4 pb-3 -mt-1 text-[10px] font-sans text-[#131E18]/40">Map data © Google</p>
            </a>

            <div className="p-5 sm:p-6 bg-[#F5F2EA] border border-[#131E18]/10 space-y-2 text-xs font-sans">
              <div className="flex items-center gap-2 text-[#131E18] font-semibold uppercase tracking-wider">
                <Clock className="w-4 h-4 text-[#C9A876]" />
                <span>Admissions Office Hours</span>
              </div>
              <p className="text-[#131E18]/70 leading-relaxed pl-6">
                {SCHOOL_INFO.hours}
              </p>
              <p className="text-[#131E18]/50 pl-6 pt-1">
                * Note: Demonstration website for R.J · Excellence Through Education.
              </p>
            </div>
          </div>

          {/* Right Column: Polished Enquiry Form */}
          <div className="lg:col-span-7 bg-[#FAF8F5] border border-[#131E18]/15 p-6 sm:p-10 lg:p-12 shadow-sm">
            
            {submitted ? (
              <div className="py-10 sm:py-12 text-center space-y-4 animate-fade-up">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#E7EDE7] flex items-center justify-center text-[#1A2821]">
                  <CheckCircle2 className="w-8 h-8 text-[#7C9283]" />
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#131E18] font-normal">
                  Thank you.
                </h3>
                <p className="text-sm sm:text-base text-[#131E18]/80 max-w-md mx-auto font-sans leading-relaxed">
                  Your enquiry has been received.<br />
                  Our admissions team will contact you shortly.
                </p>
                <p className="text-xs text-[#131E18]/50 pt-2 font-sans">
                  * Demonstration Confirmation: Since this is a demo site, no live message has been transmitted.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ parentName: '', studentName: '', email: '', phone: '', grade: 'Primary (Std I–V)', message: '' });
                    }}
                    className="btn-primary w-full sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A876]"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6" noValidate>
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-[0.26em] text-[#C9A876] font-sans font-semibold block">
                    ONLINE ENQUIRY
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl text-[#131E18] font-normal">
                    Submit an Admission Enquiry
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label htmlFor="contact-parent-name" className="block text-[11px] font-sans uppercase tracking-wider text-[#131E18]/70 mb-1.5">
                      Parent / Guardian Name *
                    </label>
                    <input
                      id="contact-parent-name"
                      type="text"
                      value={formData.parentName}
                      onChange={(e) => {
                        setFormData({ ...formData, parentName: e.target.value });
                        if (errors.parentName) setErrors({ ...errors, parentName: null });
                      }}
                      placeholder="e.g. Maya Krishnan"
                      className={`w-full px-3.5 py-3 min-h-[44px] bg-white border text-base sm:text-sm text-[#131E18] focus:outline-none transition-colors ${
                        errors.parentName ? 'border-red-500' : 'border-[#131E18]/20 focus:border-[#131E18]'
                      }`}
                    />
                    {errors.parentName && (
                      <p className="text-xs text-red-600 mt-1 flex items-center gap-1 font-sans">
                        <AlertCircle className="w-3 h-3" /> {errors.parentName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-student-name" className="block text-[11px] font-sans uppercase tracking-wider text-[#131E18]/70 mb-1.5">
                      Student Name *
                    </label>
                    <input
                      id="contact-student-name"
                      type="text"
                      value={formData.studentName}
                      onChange={(e) => {
                        setFormData({ ...formData, studentName: e.target.value });
                        if (errors.studentName) setErrors({ ...errors, studentName: null });
                      }}
                      placeholder="e.g. Vikram Krishnan"
                      className={`w-full px-3.5 py-3 min-h-[44px] bg-white border text-base sm:text-sm text-[#131E18] focus:outline-none transition-colors ${
                        errors.studentName ? 'border-red-500' : 'border-[#131E18]/20 focus:border-[#131E18]'
                      }`}
                    />
                    {errors.studentName && (
                      <p className="text-xs text-red-600 mt-1 flex items-center gap-1 font-sans">
                        <AlertCircle className="w-3 h-3" /> {errors.studentName}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label htmlFor="contact-email" className="block text-[11px] font-sans uppercase tracking-wider text-[#131E18]/70 mb-1.5">
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: null });
                      }}
                      placeholder="parent@domain.com"
                      className={`w-full px-3.5 py-3 min-h-[44px] bg-white border text-base sm:text-sm text-[#131E18] focus:outline-none transition-colors ${
                        errors.email ? 'border-red-500' : 'border-[#131E18]/20 focus:border-[#131E18]'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-600 mt-1 flex items-center gap-1 font-sans">
                        <AlertCircle className="w-3 h-3" /> {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-[11px] font-sans uppercase tracking-wider text-[#131E18]/70 mb-1.5">
                      Phone *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => {
                        setFormData({ ...formData, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: null });
                      }}
                      placeholder="+91 98765 43210"
                      className={`w-full px-3.5 py-3 min-h-[44px] bg-white border text-base sm:text-sm text-[#131E18] focus:outline-none transition-colors ${
                        errors.phone ? 'border-red-500' : 'border-[#131E18]/20 focus:border-[#131E18]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-600 mt-1 flex items-center gap-1 font-sans">
                        <AlertCircle className="w-3 h-3" /> {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-grade" className="block text-[11px] font-sans uppercase tracking-wider text-[#131E18]/70 mb-1.5">
                    Grade Interested In *
                  </label>
                  <select
                    id="contact-grade"
                    value={formData.grade}
                    onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                    className="w-full px-3.5 py-3 min-h-[44px] bg-white border border-[#131E18]/20 focus:border-[#131E18] focus:outline-none text-base sm:text-sm text-[#131E18]"
                  >
                    <option value="Early Years (Pre-KG – UKG · Ages 3–5)">Early Years (Pre-KG – UKG · Ages 3–5)</option>
                    <option value="Primary (Std I–V)">Primary (Std I–V)</option>
                    <option value="Middle School (Std VI–VIII)">Middle School (Std VI–VIII)</option>
                    <option value="Secondary (Std IX–X)">Secondary (Std IX–X)</option>
                    <option value="Higher Secondary (Std XI–XII)">Higher Secondary (Std XI–XII)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-[11px] font-sans uppercase tracking-wider text-[#131E18]/70 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows="4"
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: null });
                    }}
                    placeholder="Tell us about the student's background, academic interests, or questions for our admissions team..."
                    className={`w-full px-3.5 py-3 min-h-[44px] bg-white border text-base sm:text-sm text-[#131E18] focus:outline-none resize-none transition-colors ${
                      errors.message ? 'border-red-500' : 'border-[#131E18]/20 focus:border-[#131E18]'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-xs text-red-600 mt-1 flex items-center gap-1 font-sans">
                      <AlertCircle className="w-3 h-3" /> {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="text-[11px] text-[#131E18]/50 font-sans">
                    Demonstration interaction · No external email sent
                  </span>
                  <button
                    type="submit"
                    className="w-full sm:w-auto btn-primary cursor-pointer"
                  >
                    <span>Submit Enquiry</span>
                    <span className="btn-arrow" aria-hidden="true">→</span>
                  </button>
                </div>
              </form>
            )}

          </div>

        </div>
      </section>

      {/* Styled Campus Map Canvas */}
      <section className="py-16 sm:py-24 bg-[#F5F2EA]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-8 sm:mb-12">
            <span className="text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.26em] uppercase text-[#C9A876] block mb-1.5 sm:mb-2">
              CAMPUS LOCATION
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#131E18] font-normal">
              Find Our Campus in {SCHOOL_INFO.cityCountry}
            </h2>
          </div>

          <div className="contact-map relative w-full h-72 sm:h-96 border border-[#131E18]/20 overflow-hidden shadow-sm">
            <iframe
              title="R.J Matriculation Higher Secondary School on Google Maps"
              src="https://www.google.com/maps?q=R.J+Matriculation+Higher+Secondary+School,+Villankurichi+Road,+Coimbatore+641035&output=embed"
              className="absolute inset-0 w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className="pt-4 flex flex-wrap items-center gap-3">
            <a
              href="https://www.google.com/maps/search/?api=1&query=R.J+Matriculation+Higher+Secondary+School+Vilankurichi+Coimbatore+641035"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary group"
            >
              <span>OPEN IN GOOGLE MAPS</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C9A876] transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            <span className="text-xs text-[#131E18]/60 font-sans">{SCHOOL_INFO.fullAddress}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
