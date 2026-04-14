import { useLanguage } from '@/contexts/LanguageContext';

const steps = [
  {
    en: 'Signal',
    zh: '訊號',
    en_d: 'Name the bottleneck in hours, not buzzwords.',
    zh_d: '用小時描述瓶頸，而不是流行語。',
  },
  {
    en: 'Prototype',
    zh: '原型',
    en_d: 'Ship a demo that proves the handoff, not the model.',
    zh_d: '用可演示的原型證明「交接」，不是證明模型。',
  },
  {
    en: 'Governance',
    zh: '治理',
    en_d: 'Add audit paths before you widen autonomy.',
    zh_d: '在擴大自主範圍之前，先補上稽核路徑。',
  },
  {
    en: 'Measure',
    zh: '量測',
    en_d: 'Publish throughput deltas; retire vibes from the pitch.',
    zh_d: '公開吞吐量差異；把「感覺」移出簡報。',
  },
];

export default function BuildPublicTimeline({ className = '' }: { className?: string }) {
  const { lang, t } = useLanguage();

  return (
    <div className={`my-10 border border-[#C9A84C]/25 bg-white p-6 lg:p-8 ${className}`}>
      <p className="font-mono-data text-[10px] text-[#C9A84C] tracking-[0.2em] uppercase mb-2">
        {t('Build in Public', '公開迭代')}
      </p>
      <h3 className="font-display text-xl text-[#1C1917] mb-6">
        {t('Execution cadence', '執行節奏')}
      </h3>
      <ol className="space-y-0">
        {steps.map((s, i) => (
          <li key={s.en} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full border-2 border-[#C9A84C] text-[#C9A84C] font-mono text-xs flex items-center justify-center shrink-0">
                {i + 1}
              </div>
              {i < steps.length - 1 && <div className="w-px flex-1 bg-[#C9A84C]/30 min-h-[2rem]" />}
            </div>
            <div className="pb-8">
              <p className="font-body font-semibold text-[#1C1917]">{lang === 'en' ? s.en : s.zh}</p>
              <p className="font-body text-sm text-[#1C1917]/60 mt-1">
                {lang === 'en' ? s.en_d : s.zh_d}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
