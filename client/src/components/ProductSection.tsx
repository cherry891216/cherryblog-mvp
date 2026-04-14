/**
 * ProductSection — Kintsugi Gold
 * Light cream background, 4-step process, shield visual
 * High-key background: use dark text
 */
import { useLanguage } from '@/contexts/LanguageContext';

const SHIELD_IMG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663504848428/KWXKDUjc8oFcfApWmCT8i4/shield-visual-fejSaVnWot9AYxj4GseKhv.webp';

const steps = [
  {
    num: '01',
    en_title: 'Capture',
    zh_title: '捕捉',
    en_desc: 'Record vague, hard-to-prove verbal insults and toxic language patterns as they occur.',
    zh_desc: '記錄難以舉證的模糊語言侮辱和有毒語言模式。',
  },
  {
    num: '02',
    en_title: 'Analyze',
    zh_title: '分析',
    en_desc: 'Fine-tuned Large Language Models detect semantic patterns of gaslighting and PUA tactics.',
    zh_desc: '精調的大型語言模型偵測煤氣燈效應和 PUA 策略的語義模式。',
  },
  {
    num: '03',
    en_title: 'Map',
    zh_title: '映射',
    en_desc: 'Connect language patterns to specific articles in labor law — turning feelings into legal facts.',
    zh_desc: '將語言模式連結到勞動法中的具體條文——將感受轉化為法律事實。',
  },
  {
    num: '04',
    en_title: 'Evidence',
    zh_title: '存證',
    en_desc: 'Generate an immutable SHA-256 hashed evidence record — permanent, verifiable, court-ready.',
    zh_desc: '生成不可篡改的 SHA-256 雜湊存證記錄——永久、可驗證、可上法庭。',
  },
];

export default function ProductSection() {
  const { lang, t } = useLanguage();

  return (
    <section id="product" className="py-24 lg:py-36 bg-[#FAF6EF]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <div className="max-w-2xl mb-16 lg:mb-24">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-[#C9A84C]" />
            <span className="font-mono-data text-xs text-[#C9A84C] tracking-[0.25em] uppercase">
              {t('The Product', '產品介紹')}
            </span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-light text-[#1C1917] leading-tight mb-6">
            {lang === 'en' ? (
              <>The <em className="text-[#C9A84C] font-medium">Linguistic Shield</em><br />Protocol</>
            ) : (
              <><em className="text-[#C9A84C] font-medium">語言盾牌</em><br />協議</>
            )}
          </h2>
          <p className="font-body text-[#1C1917]/65 leading-relaxed text-lg">
            {t(
              'This is not a support group. Not a wellness app. It\'s a protocol — a system for labor integrity that transforms vague verbal attacks into structured legal assets.',
              '這不是支持小組，不是健康應用程式。這是一個協議——一個勞動誠信系統，將模糊的語言攻擊轉化為結構化的法律資產。'
            )}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Left: 4 steps */}
          <div className="space-y-8">
            {steps.map((step, i) => (
              <div
                key={step.num}
                className="group flex gap-6 p-6 border border-[#C9A84C]/20 hover:border-[#C9A84C]/50 transition-all duration-300 hover:bg-[#C9A84C]/5"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="shrink-0">
                  <span className="font-mono-data text-3xl font-bold text-[#C9A84C]/30 group-hover:text-[#C9A84C]/60 transition-colors">
                    {step.num}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#1C1917] mb-2">
                    {lang === 'en' ? step.en_title : step.zh_title}
                  </h3>
                  <p className="font-body text-sm text-[#1C1917]/65 leading-relaxed">
                    {lang === 'en' ? step.en_desc : step.zh_desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: shield visual + key concept */}
          <div className="flex flex-col gap-8">
            <div className="relative">
              <img
                src={SHIELD_IMG}
                alt="The Linguistic Shield"
                className="w-full max-w-sm mx-auto rounded-sm"
              />
            </div>

            {/* Key concept box */}
            <div className="bg-[#1C1917] p-8">
              <div className="font-mono-data text-xs text-[#C9A84C] tracking-[0.2em] uppercase mb-4">
                {t('Key Definition', '核心定義')}
              </div>
              <p className="font-display text-xl italic text-[#FAF6EF] leading-relaxed mb-4">
                {t(
                  '"Linguistic Hacking: Using PUA and gaslighting in a professional setting to undermine, control, and destroy talent."',
                  '「語言駭客：在職業環境中使用 PUA 和煤氣燈效應，以削弱、控制和摧毀人才。」'
                )}
              </p>
              <div className="kintsugi-divider my-4" />
              <div className="flex items-center gap-4">
                <div>
                  <p className="font-mono-data text-xs text-[#C9A84C] tracking-widest uppercase mb-1">
                    {t('The Shift', '典範轉移')}
                  </p>
                  <p className="font-body text-sm text-[#FAF6EF]/70">
                    {t(
                      'From "he-said-she-said" → to Data vs. Liability',
                      '從「各說各話」→ 到數據對抗責任'
                    )}
                  </p>
                </div>
              </div>
            </div>

            {/* ESG badge */}
            <div className="border border-[#C9A84C]/30 p-5 flex items-start gap-4">
              <div className="w-10 h-10 rounded-full border border-[#C9A84C]/40 flex items-center justify-center shrink-0">
                <span className="font-mono-data text-xs text-[#C9A84C]">ESG</span>
              </div>
              <div>
                <p className="font-body text-sm font-bold text-[#1C1917] mb-1">
                  {t('Reframed as ESG Risk', '重新定義為 ESG 風險')}
                </p>
                <p className="font-body text-xs text-[#1C1917]/60 leading-relaxed">
                  {t(
                    'Workplace culture is no longer a "soft" HR issue — it\'s a measurable corporate governance liability that belongs on the balance sheet.',
                    '職場文化不再是「軟性」人資問題——它是可量化的公司治理責任，應該出現在資產負債表上。'
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
