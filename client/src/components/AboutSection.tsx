/**
 * AboutSection — Kintsugi Gold
 * Dark background with gold enso, founder story, personal charisma
 * Dark section: use light text
 */
import { useLanguage } from '@/contexts/LanguageContext';

const ABOUT_BG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663504848428/KWXKDUjc8oFcfApWmCT8i4/about-texture-8Lrz45Rvt2grHvUwo3W4cs.webp';
const CHERRY_PORTRAIT = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663504848428/KWXKDUjc8oFcfApWmCT8i4/S__13901866_7a4f63db.jpg';

export default function AboutSection() {
  const { lang, t } = useLanguage();

  const milestones = [
    {
      year: '2019',
      en: 'Product Manager at Hsinchu tech ecosystem',
      zh: '新竹科技生態系產品經理',
    },
    {
      year: '2023',
      en: 'RSA Cybersecurity Conference — the lightbulb moment',
      zh: 'RSA 資安大會——靈感乍現的瞬間',
    },
    {
      year: '2024',
      en: 'Put master\'s degree on hold to build overwork.ai',
      zh: '暫停碩士學位，全力打造 overwork.ai',
    },
    {
      year: '2025',
      en: 'Launched The Linguistic Shield protocol',
      zh: '發布語言盾牌協議',
    },
  ];

  return (
    <section
      id="about"
      className="relative py-24 lg:py-36 overflow-hidden"
      style={{
        backgroundImage: `url(${ABOUT_BG})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-[#1C1917]/85" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left: portrait placeholder + kintsugi circle */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative">
              {/* Outer decorative rings */}
              <div className="absolute -inset-8 rounded-full border border-[#C9A84C]/15" />
              <div className="absolute -inset-4 rounded-full border border-[#C9A84C]/25" />

              {/* Portrait circle */}
              <div
                className="w-72 h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-2 border-[#C9A84C]/40"
                style={{
                  backgroundImage: `url(${CHERRY_PORTRAIT})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center top',
                }}
              />

              {/* Gold kintsugi accent line */}
              <div className="absolute -bottom-4 -right-4 w-12 h-12 border-2 border-[#C9A84C]/40 rounded-full" />
              <div className="absolute -bottom-2 -right-2 w-6 h-6 rounded-full bg-[#C9A84C]" />
            </div>
          </div>

          {/* Right: story */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-[#C9A84C]" />
              <span className="font-mono-data text-xs text-[#C9A84C] tracking-[0.25em] uppercase">
                {t('The Origin Story', '起源故事')}
              </span>
            </div>

            <h2 className="font-display text-4xl lg:text-5xl font-light text-[#FAF6EF] leading-tight mb-6">
              {lang === 'en' ? (
                <>From <em className="text-[#C9A84C]">Silent Attack</em><br />to Global Standard</>
              ) : (
                <><em className="text-[#C9A84C]">沉默攻擊</em><br />到全球標準</>
              )}
            </h2>

            <p className="font-body text-[#FAF6EF]/75 leading-relaxed mb-6">
              {t(
                'I\'m Cherry Shen — a product manager from Taiwan\'s Hsinchu tech hub who attended the RSA Cybersecurity Conference and had a revelation: we have billion-dollar tools to stop digital hackers, but absolutely nothing to defend against personal, verbal attacks.',
                '我是 Cherry Shen——來自台灣新竹科技重鎮的產品經理。在 RSA 資安大會上，我有了一個頓悟：我們有數十億美元的工具來阻止數位駭客，卻對個人語言攻擊毫無防備。'
              )}
            </p>

            <p className="font-body text-[#FAF6EF]/75 leading-relaxed mb-8">
              {t(
                'At that same event, I was hit with a "silent attack" — specific comments used like weapons: "You\'re unsocialized." "You\'re a giant baby." "Your hands are too clean." Those weren\'t just insults. They became the raw data that sparked overwork.ai.',
                '就在同一場活動中，我遭受了「沉默攻擊」——被當作武器使用的特定評語：「你不懂社交。」「你是個大嬰兒。」「你的手太乾淨了。」那些不只是侮辱，它們成為了點燃 overwork.ai 的原始數據。'
              )}
            </p>

            <p className="font-body text-[#FAF6EF]/65 leading-relaxed mb-8 border-l-2 border-[#C9A84C]/40 pl-5">
              {t(
                'My civil-engineering training wired me for load paths and failure modes — the same mindset I apply to AI workflows: explicit assumptions, bounded autonomy, and no mystery in the chain of custody. On the surface, I care as much about wabi-sabi restraint in UI as about throughput: enterprise software does not have to look like a parking garage.',
                '土木工程的訓練讓我習慣載重路徑與失效模式——同樣的結構化思維也用在 AI 流程：假設清楚、自主範圍有界、稽核鏈不留模糊。表面上，我同樣在意介面的侘寂留白與吞吐量：企業軟體不必長得像停車場。',
              )}
            </p>

            {/* Timeline */}
            <div className="space-y-4">
              {milestones.map((m) => (
                <div key={m.year} className="flex items-start gap-4">
                  <span className="font-mono-data text-xs text-[#C9A84C] w-10 shrink-0 mt-0.5">{m.year}</span>
                  <div className="flex-1">
                    <div className="w-full h-px bg-[#C9A84C]/20 mb-2" />
                    <p className="font-body text-sm text-[#FAF6EF]/70">{t(m.en, m.zh)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
