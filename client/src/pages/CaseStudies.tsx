/**
 * CaseStudies Page — Kintsugi Gold
 * Showcase real-world compliance and linguistic evidence applications
 * Dark section: use light text
 */
import { useLanguage } from '@/contexts/LanguageContext';
import { caseStudies } from '@/data/caseStudies';
import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

export default function CaseStudies() {
  const { lang, t } = useLanguage();
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);

  const selectedCase = selectedCaseId ? caseStudies.find(c => c.id === selectedCaseId) : null;

  return (
    <div className="min-h-screen bg-[#FAF6EF]">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden bg-[#1C1917]">
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" viewBox="0 0 1000 1000">
            <defs>
              <pattern id="kintsugi-pattern" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
                <path d="M 0 100 Q 50 50 100 100 T 200 100" stroke="#C9A84C" strokeWidth="1" fill="none" />
                <path d="M 100 0 Q 150 50 100 100 Q 50 50 100 0" stroke="#C9A84C" strokeWidth="1" fill="none" />
              </pattern>
            </defs>
            <rect width="1000" height="1000" fill="url(#kintsugi-pattern)" />
          </svg>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-[#C9A84C]" />
            <span className="font-mono-data text-xs text-[#C9A84C] tracking-[0.25em] uppercase">
              {t('Real-World Impact', '真實世界的影響')}
            </span>
          </div>

          <h1 className="font-display text-5xl lg:text-6xl font-light text-[#FAF6EF] leading-tight mb-6">
            {lang === 'en' ? (
              <>Case <em className="text-[#C9A84C]">Studies</em></>
            ) : (
              <><em className="text-[#C9A84C]">案例</em>研究</>
            )}
          </h1>

          <p className="font-body text-lg text-[#FAF6EF]/70 max-w-2xl">
            {t(
              'How overwork.ai transforms workplace compliance challenges into strategic advantages. Real cases, real results.',
              '如何 overwork.ai 將職場合規挑戰轉化為戰略優勢。真實案例，真實結果。'
            )}
          </p>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-8">
            {caseStudies.map((caseStudy) => (
              <div
                key={caseStudy.id}
                onClick={() => setSelectedCaseId(caseStudy.id)}
                className="group cursor-pointer"
              >
                <div className="relative p-8 border-2 border-[#C9A84C]/20 hover:border-[#C9A84C]/60 bg-white hover:bg-[#FAF6EF] transition-all duration-300">
                  {/* Featured badge */}
                  {caseStudy.featured && (
                    <div className="mb-4">
                      <span className="inline-block px-3 py-1 bg-[#C9A84C] text-[#1C1917] font-mono-data text-[10px] tracking-widest uppercase font-bold">
                        {t('Featured', '精選')}
                      </span>
                    </div>
                  )}

                  {/* Industry tag */}
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 border border-[#C9A84C]/30 text-[#C9A84C] font-mono-data text-[10px] tracking-widest uppercase">
                      {caseStudy.industry}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-2xl font-light text-[#1C1917] mb-3 group-hover:text-[#C9A84C] transition-colors">
                    {lang === 'en' ? caseStudy.title_en : caseStudy.title_zh}
                  </h3>

                  {/* Subtitle */}
                  <p className="font-body text-sm text-[#1C1917]/60 mb-6">
                    {lang === 'en' ? caseStudy.subtitle_en : caseStudy.subtitle_zh}
                  </p>

                  {/* Description */}
                  <p className="font-body text-[#1C1917]/75 leading-relaxed mb-6">
                    {lang === 'en' ? caseStudy.description_en : caseStudy.description_zh}
                  </p>

                  {/* Highlights */}
                  <div className="grid grid-cols-2 gap-4 mb-6 pt-6 border-t border-[#C9A84C]/10">
                    {caseStudy.highlights.slice(0, 2).map((h, idx) => (
                      <div key={idx}>
                        <p className="font-mono-data text-xs text-[#C9A84C] tracking-widest uppercase mb-1">
                          {lang === 'en' ? h.label_en : h.label_zh}
                        </p>
                        <p className="font-display text-2xl font-light text-[#1C1917]">{h.value}</p>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="flex items-center gap-2 text-[#C9A84C] font-mono-data text-sm tracking-widest uppercase group-hover:gap-3 transition-all">
                    {t('Read Full Case', '閱讀完整案例')}
                    <ChevronRight className="w-4 h-4" />
                  </div>

                  {/* Kintsugi accent */}
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 border-2 border-[#C9A84C]/20 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detail Modal */}
      {selectedCase && (
        <section className="fixed inset-0 z-50 bg-black/50 overflow-y-auto">
          <div className="min-h-screen flex items-center justify-center p-4">
            <div className="bg-white max-w-4xl w-full rounded-lg overflow-hidden max-h-[90vh] overflow-y-auto">
              {/* Close button */}
              <button
                onClick={() => setSelectedCaseId(null)}
                className="sticky top-0 right-0 z-10 p-4 bg-white hover:bg-[#FAF6EF] transition-colors float-right"
              >
                <span className="font-mono-data text-sm text-[#1C1917]/60 hover:text-[#1C1917]">✕</span>
              </button>

              <div className="p-8 lg:p-12">
                {/* Header */}
                <div className="mb-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-px bg-[#C9A84C]" />
                    <span className="font-mono-data text-xs text-[#C9A84C] tracking-[0.25em] uppercase">
                      {selectedCase.industry}
                    </span>
                  </div>

                  <h2 className="font-display text-4xl font-light text-[#1C1917] mb-4">
                    {lang === 'en' ? selectedCase.title_en : selectedCase.title_zh}
                  </h2>

                  <p className="font-body text-lg text-[#1C1917]/70">
                    {lang === 'en' ? selectedCase.subtitle_en : selectedCase.subtitle_zh}
                  </p>
                </div>

                {/* Highlights Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12 p-6 bg-[#FAF6EF] border-l-4 border-[#C9A84C]">
                  {selectedCase.highlights.map((h, idx) => (
                    <div key={idx}>
                      <p className="font-mono-data text-xs text-[#C9A84C] tracking-widest uppercase mb-2">
                        {lang === 'en' ? h.label_en : h.label_zh}
                      </p>
                      <p className="font-display text-3xl font-light text-[#1C1917]">{h.value}</p>
                    </div>
                  ))}
                </div>

                {/* Three-column layout */}
                <div className="grid lg:grid-cols-3 gap-8 mb-12">
                  {/* Challenge */}
                  <div>
                    <h3 className="font-display text-xl font-light text-[#1C1917] mb-4">
                      {t('The Challenge', '挑戰')}
                    </h3>
                    <p className="font-body text-[#1C1917]/75 leading-relaxed">
                      {lang === 'en' ? selectedCase.challenge_en : selectedCase.challenge_zh}
                    </p>
                  </div>

                  {/* Solution */}
                  <div>
                    <h3 className="font-display text-xl font-light text-[#1C1917] mb-4">
                      {t('Our Solution', '我們的解決方案')}
                    </h3>
                    <p className="font-body text-[#1C1917]/75 leading-relaxed">
                      {lang === 'en' ? selectedCase.solution_en : selectedCase.solution_zh}
                    </p>
                  </div>

                  {/* Outcome */}
                  <div>
                    <h3 className="font-display text-xl font-light text-[#1C1917] mb-4">
                      {t('The Outcome', '結果')}
                    </h3>
                    <p className="font-body text-[#1C1917]/75 leading-relaxed">
                      {lang === 'en' ? selectedCase.outcome_en : selectedCase.outcome_zh}
                    </p>
                  </div>
                </div>

                {/* Full Content */}
                <div className="prose prose-sm max-w-none mb-8">
                  <div className="font-body text-[#1C1917]/75 leading-relaxed whitespace-pre-wrap">
                    {lang === 'en' ? selectedCase.fullContent_en : selectedCase.fullContent_zh}
                  </div>
                </div>

                {/* Footer */}
                <div className="pt-8 border-t border-[#C9A84C]/10">
                  <button
                    onClick={() => setSelectedCaseId(null)}
                    className="px-6 py-3 border border-[#C9A84C] text-[#C9A84C] font-mono-data text-sm tracking-widest uppercase hover:bg-[#C9A84C] hover:text-white transition-colors"
                  >
                    {t('Close', '關閉')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
