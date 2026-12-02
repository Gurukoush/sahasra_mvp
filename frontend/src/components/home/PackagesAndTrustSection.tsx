import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Star, ChevronLeft, ChevronRight, ArrowRight, BookOpen } from 'lucide-react';
import { HEALTH_PACKAGES, PATIENT_REVIEWS, HEALTH_ARTICLES } from '../../data/homepageData';
import { ScrollReveal, SectionHeader } from '../motion/MotionPrimitives';

export const PackagesAndTrustSection: React.FC = () => {
  const [reviewIdx, setReviewIdx] = useState(0);
  const currentReview = PATIENT_REVIEWS[reviewIdx];

  const handlePrev = () =>
    setReviewIdx((prev) => (prev - 1 + PATIENT_REVIEWS.length) % PATIENT_REVIEWS.length);
  const handleNext = () => setReviewIdx((prev) => (prev + 1) % PATIENT_REVIEWS.length);

  return (
    <>
      {/* 13. Health Packages */}
      <section className="relative py-16 sm:py-20 bg-[#06171A]/70 border-b border-[#2DD4BF]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
            <SectionHeader
              eyebrow="Preventive Care"
              title="Health Checkup Packages"
              description="Transparent preventive screening bundles designed for early detection and healthier lives (demonstration pricing)."
            />
            <Link
              to="/packages"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2DD4BF] hover:text-[#DDF5ED] transition-colors shrink-0"
            >
              <span>Compare All Packages</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {HEALTH_PACKAGES.map((pkg, idx) => (
              <ScrollReveal key={pkg.id} delay={idx * 0.08}>
                <div
                  className={`relative flex h-full flex-col justify-between rounded-3xl p-6 transition-all ${
                    pkg.popular
                      ? 'border-2 border-[#2DD4BF]/70 bg-gradient-to-b from-[#083534] to-[#051618] shadow-[0_24px_60px_-15px_rgba(13,148,136,0.35)]'
                      : 'glass-panel glass-panel-hover'
                  }`}
                >
                  {pkg.popular && (
                    <span className="absolute -top-3 right-6 rounded-full bg-gradient-to-r from-[#F97316] to-[#FB923C] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#041517] shadow-lg">
                      Most Popular
                    </span>
                  )}

                  <div>
                    <h3 className="text-lg font-bold text-[#F8FAFC]">{pkg.name}</h3>
                    <div className="mt-3 flex items-baseline gap-2.5">
                      <span className="text-3xl font-extrabold text-[#2DD4BF]">
                        ₹{pkg.discountedPrice.toLocaleString('en-IN')}
                      </span>
                      <span className="text-sm text-[#64748B] line-through">
                        ₹{pkg.originalPrice.toLocaleString('en-IN')}
                      </span>
                      <span className="rounded-full bg-[#0D9488]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#DDF5ED]">
                        {pkg.testsCount} Tests
                      </span>
                    </div>

                    <ul className="mt-5 space-y-2.5 border-t border-[#2DD4BF]/15 pt-4 text-xs sm:text-sm text-[#CBD5E1]">
                      {pkg.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    <Link
                      to="/packages"
                      className={`block w-full text-center rounded-xl py-3 text-xs font-bold ${
                        pkg.popular ? 'teal-glow-btn' : 'teal-outline-btn'
                      }`}
                    >
                      View Package Details
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 14. Sample Patient Feedback */}
      <section className="relative py-16 sm:py-20 border-b border-[#2DD4BF]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            align="center"
            eyebrow="Sample Patient Stories (Demo)"
            title="What Our Patients Say"
            description="Illustrative patient experiences demonstrating connected booking, compassionate care, and digital follow-up."
            className="mb-10"
          />

          <div className="glass-panel mx-auto max-w-4xl rounded-3xl p-6 sm:p-8 border border-[#2DD4BF]/30">
            <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
              <div className="md:col-span-8 space-y-4">
                <div className="flex items-center gap-1" aria-label={`${currentReview.rating} out of 5 stars`}>
                  {Array.from({ length: currentReview.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
                  ))}
                  <span className="ml-2 rounded-full bg-[#0D9488]/20 px-2.5 py-0.5 text-[11px] font-medium text-[#2DD4BF]">
                    {currentReview.department}
                  </span>
                </div>

                <blockquote className="text-base sm:text-lg font-medium text-[#F8FAFC] leading-relaxed">
                  “{currentReview.quote}”
                </blockquote>

                <div className="flex items-center justify-between pt-2">
                  <div>
                    <div className="text-sm font-bold text-[#DDF5ED]">
                      {currentReview.patientName}
                    </div>
                    <div className="text-xs text-[#94A3B8]">{currentReview.city}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous testimonial"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#2DD4BF]/30 bg-[#051215] text-[#DDF5ED] hover:bg-[#0D9488]/25"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next testimonial"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#2DD4BF]/30 bg-[#051215] text-[#DDF5ED] hover:bg-[#0D9488]/25"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="md:col-span-4 flex justify-center">
                <img
                  src={currentReview.image}
                  alt={currentReview.patientName}
                  className="h-44 w-44 rounded-2xl object-cover border border-[#2DD4BF]/35 shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 15. Health Awareness Articles */}
      <section className="relative py-16 sm:py-20 bg-[#06171A]/70 border-b border-[#2DD4BF]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
            <SectionHeader
              eyebrow="Health Insights"
              title="Health Awareness Articles"
              description="Reviewed educational briefs from ABC Hospital specialists to help families stay proactive."
            />
            <Link
              to="/blogs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2DD4BF] hover:text-[#DDF5ED] transition-colors shrink-0"
            >
              <span>View All Articles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {HEALTH_ARTICLES.map((art, idx) => (
              <ScrollReveal key={art.id} delay={idx * 0.08}>
                <article className="glass-panel glass-panel-hover group flex h-full flex-col overflow-hidden rounded-2xl">
                  <div className="relative h-48 overflow-hidden bg-[#041013]">
                    <img
                      src={art.image}
                      alt={art.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-[#041417]/85 border border-[#2DD4BF]/35 px-3 py-1 text-[11px] font-semibold text-[#2DD4BF]">
                      {art.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center gap-1.5 text-[11px] text-[#94A3B8] mb-2">
                        <BookOpen className="w-3.5 h-3.5 text-[#2DD4BF]" />
                        <span>{art.readTime}</span>
                      </div>
                      <h3 className="text-base font-bold text-[#F8FAFC] group-hover:text-[#2DD4BF] transition-colors">
                        {art.title}
                      </h3>
                      <p className="mt-2 text-xs text-[#94A3B8] leading-relaxed">{art.excerpt}</p>
                    </div>
                    <Link
                      to="/blogs"
                      className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#2DD4BF] hover:underline"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
