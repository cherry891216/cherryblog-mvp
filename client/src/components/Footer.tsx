/**
 * Footer — Kintsugi Gold
 * Dark ink background, gold accents
 */
import { useLanguage } from '@/contexts/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#1C1917] py-12 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">

          {/* Brand */}
          <div>
            <div className="font-display text-2xl font-semibold text-[#FAF6EF] mb-1">
              Cherry Shen
            </div>
            <div className="font-mono-data text-xs text-[#C9A84C] tracking-[0.2em] uppercase">
              Price the Truth
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-6">
            {[
              { href: '/#about', en: 'About', zh: '關於我' },
              { href: '/#product', en: 'The Shield', zh: '語言盾牌' },
              { href: '/pitch', en: 'Pitch', zh: '論述' },
              { href: '/docs', en: 'Docs', zh: '文件' },
              { href: '/#investor', en: 'Investors', zh: '投資人' },
              { href: '/#pricing', en: 'Pricing', zh: '定價' },
              { href: '/#contact', en: 'Connect', zh: '聯繫' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-body text-xs text-[#FAF6EF]/50 hover:text-[#C9A84C] transition-colors tracking-wide"
              >
                {t(link.en, link.zh)}
              </a>
            ))}
          </div>

          {/* overwork.ai link */}
          <div className="text-right">
            <a
              href="https://overwork.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-data text-xs text-[#C9A84C] hover:text-[#E8C97A] transition-colors tracking-widest uppercase"
            >
              overwork.ai ↗
            </a>
          </div>
        </div>

        <div className="kintsugi-divider my-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-[#FAF6EF]/30">
            © 2025 Cherry Shen · overwork.ai · {t('All rights reserved.', '版權所有。')}
          </p>
          <p className="font-mono-data text-xs text-[#FAF6EF]/20 tracking-widest">
            {t('WRITING THE CODE THAT ENDS SILENCE', '寫下終結沉默時代的程式碼')}
          </p>
        </div>
      </div>
    </footer>
  );
}
