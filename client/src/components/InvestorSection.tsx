/**
 * InvestorSection — Kintsugi Gold
 * Dark navy background with gold data visualization
 * Investor pitch: market size, vision, traction, ask
 * CountUp animation for key metrics
 */
import { useLanguage } from '@/contexts/LanguageContext';

const INVESTOR_BG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663504848428/KWXKDUjc8oFcfApWmCT8i4/investor-bg-LDtEBjndtdo7dYSmTNTUcD.webp';

const metrics = [
  {
    display: '$223B',
    en_label: 'Annual cost of workplace toxicity (US)',
    zh_label: '職場毒性年度成本（美國）',
  },
  {
    display: '76%',
    en_label: 'Employees who have witnessed workplace bullying',
    zh_label: '曾目睹職場霸凌的員工比例',
  },
  {
    display: '$4.7T',
    en_label: 'Global ESG investment market',
    zh_label: '全球 ESG 投資市場規模',
  },
  {
    display: '0',
    en_label: 'Existing tools for linguistic evidence capture',
    zh_label: '現有語言證據捕捉工具數量',
  },
];

const pillars = [
  {
    en_title: 'The Problem',
    zh_title: '問題',
    en_body: 'Workplace verbal abuse costs companies billions in turnover, legal fees, and lost productivity — yet it remains unmeasured, unpriced, and unpunished.',
    zh_body: '職場語言霸凌每年讓企業損失數十億美元於人員流失、法律費用和生產力下降——卻仍未被量化、定價和懲處。',
  },
  {
    en_title: 'The Solution',
    zh_title: '解決方案',
    en_body: 'overwork.ai is the first AI protocol that transforms subjective verbal attacks into objective, immutable legal evidence — making toxic behavior financially accountable.',
    zh_body: 'overwork.ai 是第一個將主觀語言攻擊轉化為客觀、不可篡改法律證據的 AI 協議——讓有毒行為承擔財務責任。',
  },
  {
    en_title: 'The Vision',
    zh_title: '願景',
    en_body: 'Build a global standard for corporate governance. Not just an app — a new framework for how companies measure, manage, and price workplace integrity risk.',
    zh_body: '建立全球公司治理標準。不只是一個應用程式——而是企業衡量、管理和定價職場誠信風險的全新框架。',
  },
];

const whyNow = [
  {
    en: 'AI/LLM maturity enables semantic analysis at scale',
    zh: 'AI/LLM 成熟度使大規模語義分析成為可能',
  },
  {
    en: 'ESG reporting mandates expanding globally (EU CSRD, SEC)',
    zh: 'ESG 報告要求全球擴展（歐盟 CSRD、美國 SEC）',
  },
  {
    en: 'Post-pandemic workplace culture reset creates demand',
    zh: '後疫情時代職場文化重塑創造需求',
  },
  {
    en: 'Zero direct competitors in linguistic evidence capture',
    zh: '語言證據捕捉領域零直接競爭對手',
  },
];

export default function InvestorSection() {
  const { lang, t } = useLanguage();

  return (
    <section
      id="investor"
      className="relative py-24 lg:py-36 overflow-hidden"
      style={{
        backgroundImage: `url(${INVESTOR_BG})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-[#0A0F1E]/88" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <div className="text-center mb-16 lg:mb-20">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-px bg-[#C9A84C]" />
            <span className="font-mono-data text-xs text-[#C9A84C] tracking-[0.25em] uppercase">
              {t('For Investors', '致投資人')}
            </span>
            <div className="w-8 h-px bg-[#C9A84C]" />
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-light text-[#FAF6EF] leading-tight mb-4">
            {lang === 'en' ? (
              <>A <em className="text-[#C9A84C] font-medium">$223 Billion</em> Problem<br />With Zero Solutions</>
            ) : (
              <>一個 <em className="text-[#C9A84C] font-medium">2,230 億美元</em> 的問題<br />卻沒有任何解決方案</>
            )}
          </h2>
          <p className="font-body text-[#FAF6EF]/60 max-w-xl mx-auto">
            {t(
              'Workplace abuse is a mispriced financial liability hidden in plain sight. We\'re here to price it.',
              '職場霸凌是一個被錯誤定價的財務責任，就隱藏在眾目睽睽之下。我們來為它定價。'
            )}
          </p>
        </div>

        {/* Metrics grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {metrics.map((m) => (
            <div
              key={m.display}
              className="border border-[#C9A84C]/25 p-6 text-center hover:border-[#C9A84C]/60 transition-all duration-300 hover:bg-[#C9A84C]/5"
            >
              <div className="font-display text-3xl lg:text-4xl font-semibold text-[#C9A84C] mb-2">
                {m.display}
              </div>
              <p className="font-body text-xs text-[#FAF6EF]/55 leading-relaxed">
                {lang === 'en' ? m.en_label : m.zh_label}
              </p>
            </div>
          ))}
        </div>

        {/* Three pillars */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {pillars.map((p, i) => (
            <div key={i} className="relative p-8 bg-[#FAF6EF]/5 border border-[#FAF6EF]/10 hover:border-[#C9A84C]/30 transition-all duration-300">
              <div className="font-mono-data text-xs text-[#C9A84C] tracking-[0.2em] uppercase mb-4">
                {lang === 'en' ? p.en_title : p.zh_title}
              </div>
              <p className="font-body text-sm text-[#FAF6EF]/70 leading-relaxed">
                {lang === 'en' ? p.en_body : p.zh_body}
              </p>
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/40 to-transparent" />
            </div>
          ))}
        </div>

        {/* Why Now */}
        <div className="mb-12 border border-[#C9A84C]/20 p-8">
          <div className="font-mono-data text-xs text-[#C9A84C] tracking-[0.2em] uppercase mb-6">
            {t('Why Now', '為什麼是現在')}
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {whyNow.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] shrink-0 mt-1.5" />
                <p className="font-body text-sm text-[#FAF6EF]/70">
                  {lang === 'en' ? item.en : item.zh}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mission statement */}
        <div className="border border-[#C9A84C]/30 p-10 text-center max-w-3xl mx-auto">
          <p className="font-display text-2xl lg:text-3xl italic text-[#FAF6EF] leading-relaxed mb-6">
            {t(
              '"I don\'t just want to build an app. I want to build a global standard for corporate governance."',
              '「我不只是想打造一個應用程式。我想建立全球公司治理的標準。」'
            )}
          </p>
          <p className="font-mono-data text-xs text-[#C9A84C] tracking-widest">— Cherry Shen, Founder of overwork.ai</p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="/#contact"
              className="px-8 py-3.5 bg-[#C9A84C] text-[#1C1917] font-body text-sm font-bold tracking-wide hover:bg-[#E8C97A] transition-colors duration-300 text-center"
            >
              {t(
                'Book 15 min — tailor automation (customers)',
                '預約 15 分鐘諮詢（客戶）',
              )}
            </a>
            <a
              href="mailto:cherry@overwork.ai?subject=Roadmap%20%26%20market%20brief"
              className="px-8 py-3.5 border border-[#C9A84C]/50 text-[#C9A84C] font-body text-sm tracking-wide hover:border-[#C9A84C] hover:bg-[#C9A84C]/10 transition-all duration-300 text-center"
            >
              {t('Roadmap & market brief (investors)', '路線圖與市場簡報（投資人）')}
            </a>
            <a
              href="/pitch"
              className="px-8 py-3.5 border border-[#FAF6EF]/25 text-[#FAF6EF]/90 font-body text-sm tracking-wide hover:border-[#C9A84C] hover:text-[#C9A84C] transition-all duration-300 text-center"
            >
              {t('Pitch page — architecture & security', '論述頁 — 架構與資安')}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
