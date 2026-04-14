/**
 * PricingSection — Kintsugi Gold
 * Light cream background, 4 pricing tiers, gold popular badge
 */
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from 'sonner';

const plans = [
  {
    id: 'kintsugi',
    en_name: 'Kintsugi Shield',
    zh_name: '金繼盾牌',
    price: 0,
    interval_en: 'forever',
    interval_zh: '永久免費',
    en_tagline: 'Begin your protection',
    zh_tagline: '開始你的防護',
    features_en: [
      '5 Semantic Analyses / month',
      'Basic Article 14 Assessment',
      'Public Bullying Database Access',
    ],
    features_zh: [
      '每月 5 次語義分析',
      '基礎第 14 條評估',
      '公開霸凌資料庫存取',
    ],
    cta_en: 'Start Free',
    cta_zh: '免費開始',
    popular: false,
    dark: false,
  },
  {
    id: 'zenith',
    en_name: 'Zenith Vault',
    zh_name: '頂峰金庫',
    price: 19,
    interval_en: 'per month',
    interval_zh: '每月',
    en_tagline: 'For the serious defender',
    zh_tagline: '為認真的捍衛者',
    features_en: [
      'Unlimited Multimodal Analysis',
      'Immutable SHA-256 Evidence Vault',
      'Monthly Power Symmetry Report',
    ],
    features_zh: [
      '無限多模態分析',
      '不可篡改 SHA-256 存證金庫',
      '每月權力對稱報告',
    ],
    cta_en: 'Get Zenith',
    cta_zh: '立即訂閱',
    popular: true,
    dark: true,
  },
  {
    id: 'katana',
    en_name: 'Katana Draft',
    zh_name: '武士刀草稿',
    price: 89,
    interval_en: 'one-time',
    interval_zh: '一次性付款',
    en_tagline: 'When you\'re ready to act',
    zh_tagline: '準備採取行動時',
    features_en: [
      'AI-Generated Legal Draft (PDF)',
      'Quantified Damage Calculation',
      'Lawyer Referral Priority',
    ],
    features_zh: [
      'AI 生成法律草稿（PDF）',
      '量化損害賠償計算',
      '律師轉介優先權',
    ],
    cta_en: 'Get Draft',
    cta_zh: '取得草稿',
    popular: false,
    dark: false,
  },
  {
    id: 'enso',
    en_name: 'Ensō Index',
    zh_name: '圓相指數',
    price: null,
    interval_en: 'enterprise',
    interval_zh: '企業方案',
    en_tagline: 'For organizations that lead',
    zh_tagline: '為引領未來的組織',
    features_en: [
      'Corporate Integrity Due Diligence',
      'Founder Red-flag Detection',
      'No-PUA Certification Label',
    ],
    features_zh: [
      '企業誠信盡職調查',
      '創辦人紅旗偵測',
      'No-PUA 認證標章',
    ],
    cta_en: 'Contact Us',
    cta_zh: '聯繫我們',
    popular: false,
    dark: false,
  },
];

export default function PricingSection() {
  const { lang, t } = useLanguage();

  const handleCTA = (plan: typeof plans[0]) => {
    if (plan.id === 'enso') {
      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      toast.success(
        lang === 'en'
          ? `${plan.en_name} — launching soon! Join the waitlist below.`
          : `${plan.zh_name} — 即將推出！請在下方加入候補名單。`,
        { duration: 4000 }
      );
      setTimeout(() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }), 500);
    }
  };

  return (
    <section id="pricing" className="py-24 lg:py-36 bg-[#FAF6EF]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-px bg-[#C9A84C]" />
            <span className="font-mono-data text-xs text-[#C9A84C] tracking-[0.25em] uppercase">
              {t('Pricing', '定價方案')}
            </span>
            <div className="w-8 h-px bg-[#C9A84C]" />
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-light text-[#1C1917] leading-tight mb-4">
            {lang === 'en' ? (
              <>What If Every Toxic Comment<br />Had a <em className="text-[#C9A84C] font-medium">Price Tag?</em></>
            ) : (
              <>如果每一句有毒評語<br />都有一個<em className="text-[#C9A84C] font-medium">價格標籤</em>？</>
            )}
          </h2>
          <p className="font-body text-[#1C1917]/60 max-w-lg mx-auto">
            {t(
              'Choose the level of protection that fits your situation. Start free, upgrade when you\'re ready.',
              '選擇適合您情況的保護等級。免費開始，準備好時再升級。'
            )}
          </p>
        </div>

        {/* Pricing grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative flex flex-col p-7 transition-all duration-300 ${
                plan.dark
                  ? 'bg-[#1C1917] text-[#FAF6EF] border border-[#C9A84C]/40 shadow-xl shadow-[#C9A84C]/10'
                  : 'bg-white border border-[#C9A84C]/20 hover:border-[#C9A84C]/50 hover:shadow-lg hover:shadow-[#C9A84C]/8 hover:-translate-y-1'
              }`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="popular-badge whitespace-nowrap">
                    {t('Most Popular', '最受歡迎')}
                  </span>
                </div>
              )}

              {/* Plan name */}
              <div className="mb-6">
                <div className={`font-mono-data text-[10px] tracking-[0.2em] uppercase mb-2 ${plan.dark ? 'text-[#C9A84C]' : 'text-[#C9A84C]'}`}>
                  {lang === 'en' ? plan.en_name : plan.zh_name}
                </div>
                <p className={`font-body text-xs leading-relaxed ${plan.dark ? 'text-[#FAF6EF]/60' : 'text-[#1C1917]/55'}`}>
                  {lang === 'en' ? plan.en_tagline : plan.zh_tagline}
                </p>
              </div>

              {/* Price */}
              <div className="mb-6">
                {plan.price === null ? (
                  <div>
                    <span className={`font-display text-4xl font-semibold ${plan.dark ? 'text-[#FAF6EF]' : 'text-[#1C1917]'}`}>
                      {t('Custom', '客製化')}
                    </span>
                  </div>
                ) : (
                  <div className="flex items-end gap-1">
                    <span className={`font-display text-4xl font-semibold ${plan.dark ? 'text-[#FAF6EF]' : 'text-[#1C1917]'}`}>
                      {plan.price === 0 ? t('Free', '免費') : `$${plan.price}`}
                    </span>
                    {plan.price > 0 && (
                      <span className={`font-body text-xs pb-1.5 ${plan.dark ? 'text-[#FAF6EF]/50' : 'text-[#1C1917]/45'}`}>
                        {lang === 'en' ? plan.interval_en : plan.interval_zh}
                      </span>
                    )}
                  </div>
                )}
                {plan.price === 0 && (
                  <span className={`font-body text-xs ${plan.dark ? 'text-[#FAF6EF]/50' : 'text-[#1C1917]/45'}`}>
                    {lang === 'en' ? plan.interval_en : plan.interval_zh}
                  </span>
                )}
              </div>

              {/* Divider */}
              <div className={`h-px mb-6 ${plan.dark ? 'bg-[#C9A84C]/30' : 'bg-[#C9A84C]/20'}`} />

              {/* Features */}
              <ul className="flex-1 space-y-3 mb-8">
                {(lang === 'en' ? plan.features_en : plan.features_zh).map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <svg
                      className={`w-4 h-4 shrink-0 mt-0.5 ${plan.dark ? 'text-[#C9A84C]' : 'text-[#C9A84C]'}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className={`font-body text-xs leading-relaxed ${plan.dark ? 'text-[#FAF6EF]/75' : 'text-[#1C1917]/70'}`}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                onClick={() => handleCTA(plan)}
                className={`w-full py-3 font-body text-sm tracking-wide transition-all duration-300 ${
                  plan.dark
                    ? 'bg-[#C9A84C] text-[#1C1917] font-bold hover:bg-[#E8C97A]'
                    : plan.id === 'enso'
                    ? 'border border-[#1C1917] text-[#1C1917] hover:bg-[#1C1917] hover:text-[#FAF6EF]'
                    : 'border border-[#C9A84C] text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#1C1917]'
                }`}
              >
                {lang === 'en' ? plan.cta_en : plan.cta_zh}
              </button>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="text-center font-body text-xs text-[#1C1917]/40 mt-8">
          {t(
            'All prices in USD. Enterprise plans are billed annually. Cancel anytime.',
            '所有價格以美元計算。企業方案按年計費。隨時可取消。'
          )}
        </p>
      </div>
    </section>
  );
}
