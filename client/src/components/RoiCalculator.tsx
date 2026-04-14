/**
 * B2B-style ROI calculator — transparent assumptions, bilingual
 */
import { useMemo, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

const COORD_TAX = 0.4;
const AI_RELIEF = 0.85;

export default function RoiCalculator({ className = '' }: { className?: string }) {
  const { lang, t } = useLanguage();
  const [team, setTeam] = useState(12);
  const [hoursWeek, setHoursWeek] = useState(6);
  const [hourlyUsd, setHourlyUsd] = useState(85);

  const { annualWasteUsd, annualSaveUsd, hoursSaved } = useMemo(() => {
    const annualHours = team * hoursWeek * 52;
    const wasteHours = annualHours * COORD_TAX;
    const saved = wasteHours * AI_RELIEF;
    const wasteUsd = wasteHours * hourlyUsd;
    const saveUsd = saved * hourlyUsd;
    return {
      annualWasteUsd: wasteUsd,
      annualSaveUsd: saveUsd,
      hoursSaved: saved,
    };
  }, [team, hoursWeek, hourlyUsd]);

  const fmt = (n: number) =>
    new Intl.NumberFormat(lang === 'en' ? 'en-US' : 'zh-TW', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(n);

  return (
    <div
      className={`my-10 border border-[#C9A84C]/30 bg-white p-6 lg:p-8 shadow-sm ${className}`}
    >
      <div className="mb-6">
        <p className="font-mono-data text-[10px] text-[#C9A84C] tracking-[0.2em] uppercase mb-2">
          {t('Interactive', '互動')}
        </p>
        <h3 className="font-display text-xl text-[#1C1917]">
          {t('Rough-cut annual ROI (coordination tax model)', '粗略年度 ROI（協調稅模型）')}
        </h3>
        <p className="font-body text-sm text-[#1C1917]/60 mt-2 leading-relaxed">
          {t(
            `Assumes ${Math.round(COORD_TAX * 100)}% of time on this workflow is coordination waste, and AI removes ${Math.round(AI_RELIEF * 100)}% of that waste after human-in-the-loop deployment. Tune inputs to match your ops review.`,
            `假設此流程上有 ${Math.round(COORD_TAX * 100)}% 屬協調浪費，導入 AI（含人工確認）後可消除其中約 ${Math.round(AI_RELIEF * 100)}%。請依營運實情調整。`
          )}
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-6 mb-8">
        <div>
          <Label className="font-mono-data text-[10px] text-[#1C1917]/50 uppercase tracking-widest">
            {t('People on this workflow', '涉及此流程人數')}
          </Label>
          <Input
            type="number"
            min={1}
            value={team}
            onChange={(e) => setTeam(Number(e.target.value) || 0)}
            className="mt-2 border-[#1C1917]/20"
          />
        </div>
        <div>
          <Label className="font-mono-data text-[10px] text-[#1C1917]/50 uppercase tracking-widest">
            {t('Hours / week / person (this process)', '每人每週耗時（此流程）')}
          </Label>
          <Input
            type="number"
            min={0}
            step={0.5}
            value={hoursWeek}
            onChange={(e) => setHoursWeek(Number(e.target.value) || 0)}
            className="mt-2 border-[#1C1917]/20"
          />
        </div>
        <div>
          <Label className="font-mono-data text-[10px] text-[#1C1917]/50 uppercase tracking-widest">
            {t('Loaded hourly cost (USD)', '全負載時薪（USD）')}
          </Label>
          <Input
            type="number"
            min={0}
            value={hourlyUsd}
            onChange={(e) => setHourlyUsd(Number(e.target.value) || 0)}
            className="mt-2 border-[#1C1917]/20"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4 border-t border-[#C9A84C]/20 pt-6">
        <div className="text-center md:text-left">
          <p className="font-mono-data text-[10px] text-[#1C1917]/45 uppercase tracking-widest mb-1">
            {t('Implied waste / yr', '推估浪費／年')}
          </p>
          <p className="font-display text-2xl text-[#1C1917]/80">{fmt(annualWasteUsd)}</p>
        </div>
        <div className="text-center md:text-left">
          <p className="font-mono-data text-[10px] text-[#1C1917]/45 uppercase tracking-widest mb-1">
            {t('Hours saved / yr (model)', '節省工時／年（模型）')}
          </p>
          <p className="font-display text-2xl text-[#C9A84C]">
            {Math.round(hoursSaved).toLocaleString()}
          </p>
        </div>
        <div className="text-center md:text-left">
          <p className="font-mono-data text-[10px] text-[#1C1917]/45 uppercase tracking-widest mb-1">
            {t('Cash-like savings / yr', '約當節省／年')}
          </p>
          <p className="font-display text-2xl text-[#C9A84C] font-semibold">{fmt(annualSaveUsd)}</p>
        </div>
      </div>
    </div>
  );
}
