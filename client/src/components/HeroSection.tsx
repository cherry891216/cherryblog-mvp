/**
 * HeroSection — Kintsugi Gold
 * Full-viewport hero with kintsugi background, typewriter headline, founder quote
 * Light background image with DARK text (high-key image rule)
 */
import { useEffect, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

const HERO_BG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663504848428/KWXKDUjc8oFcfApWmCT8i4/hero-bg-jyyHxpiLHm9b6E8pYTjQBn.webp';

const TYPEWRITER_EN = ['Price the Truth.', 'End the Silence.', 'Make Bullying Expensive.'];
const TYPEWRITER_ZH = ['為真相定價。', '終結沉默。', '讓霸凌付出代價。'];

export default function HeroSection() {
  const { lang, t } = useLanguage();
  const phrases = lang === 'en' ? TYPEWRITER_EN : TYPEWRITER_ZH;
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setPhraseIdx((i) => (i + 1) % phrases.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, phraseIdx, phrases]);

  // Reset on language change
  useEffect(() => {
    setDisplayed('');
    setIsDeleting(false);
    setPhraseIdx(0);
  }, [lang]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        backgroundImage: `url(${HERO_BG})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Subtle warm overlay */}
      <div className="absolute inset-0 bg-[#FAF6EF]/60" />

      {/* Decorative gold hairline — vertical left */}
      <div className="absolute left-12 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#C9A84C]/40 to-transparent hidden lg:block" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-24 pb-16 w-full">
        <div className="max-w-3xl">
          {/* Overline */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-px bg-[#C9A84C]" />
            <span className="font-mono-data text-xs text-[#C9A84C] tracking-[0.25em] uppercase">
              {t('Founder · overwork.ai', '創辦人 · overwork.ai')}
            </span>
          </div>

          {/* Main headline */}
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-light text-[#1C1917] leading-[1.05] mb-6">
            {t('Cherry', 'Cherry')}{' '}
            <span className="font-semibold italic text-gold-gradient" style={{
              background: 'linear-gradient(135deg, #C9A84C 0%, #E8C97A 50%, #9A7830 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              {t('Shen', 'Shen')}
            </span>
          </h1>

          {/* Typewriter */}
          <div className="mb-8 h-12 flex items-center">
            <span className="font-display text-2xl sm:text-3xl lg:text-4xl font-light text-[#1C1917]/80 italic">
              {displayed}
              <span className="inline-block w-0.5 h-8 bg-[#C9A84C] ml-1 animate-pulse" />
            </span>
          </div>

          {/* Description */}
          <p className="font-body text-base lg:text-lg text-[#1C1917]/70 leading-relaxed max-w-xl mb-10">
            {t(
              'Product manager turned founder. I built overwork.ai — The Linguistic Shield — to transform workplace verbal attacks into verifiable legal assets. Because silence has a price, and truth should too.',
              '從產品經理到創辦人。我建立了 overwork.ai——語言盾牌——將職場語言攻擊轉化為可驗證的法律資產。因為沉默有代價，真相也應該有價值。'
            )}
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => document.querySelector('#investor')?.scrollIntoView({ behavior: 'smooth' })}
              className="group flex items-center gap-2 px-8 py-3.5 bg-[#1C1917] text-[#FAF6EF] font-body text-sm tracking-wide hover:bg-[#C9A84C] hover:text-[#1C1917] transition-all duration-300"
            >
              {t('Investor Deck', '投資人資料')}
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
            <button
              onClick={() => document.querySelector('#product')?.scrollIntoView({ behavior: 'smooth' })}
              className="group flex items-center gap-2 px-8 py-3.5 border border-[#1C1917]/30 text-[#1C1917] font-body text-sm tracking-wide hover:border-[#C9A84C] hover:text-[#C9A84C] transition-all duration-300"
            >
              {t('See The Shield', '了解語言盾牌')}
            </button>
          </div>
        </div>

        {/* Founder quote — bottom right */}
        <div className="absolute bottom-16 right-12 max-w-sm hidden xl:block">
          <div className="border-l-2 border-[#C9A84C] pl-5">
            <p className="font-display text-lg italic text-[#1C1917]/70 leading-relaxed">
              {t(
                '"They told me my hands were too clean. They were right — these hands are busy writing the code that ends the era of silence."',
                '「他們說我的手太乾淨了。他們說得對——這雙手正忙著寫下終結沉默時代的程式碼。」'
              )}
            </p>
            <p className="font-mono-data text-xs text-[#C9A84C] mt-3 tracking-widest">— Cherry Shen</p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="font-mono-data text-[10px] text-[#1C1917]/40 tracking-widest uppercase">
          {t('scroll', 'scroll')}
        </span>
        <svg className="w-4 h-4 text-[#C9A84C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
