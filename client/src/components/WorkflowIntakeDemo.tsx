/**
 * Client-side micro-demo: unstructured request → structured intake (heuristic, no API)
 */
import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

function analyzeIntake(raw: string, lang: 'en' | 'zh') {
  const lower = raw.toLowerCase();
  const urgency =
    /urgent|asap|今天|急|立刻|eod|immediately/i.test(raw) || raw.length < 80
      ? lang === 'en'
        ? 'high'
        : '高'
      : lang === 'en'
        ? 'normal'
        : '一般';
  const intent =
    /quote|pricing|報價|價格|提案|rfq/i.test(raw)
      ? lang === 'en'
        ? 'Quote / RFQ'
        : '報價／詢價'
      : /onboard|vendor|供應商|導入/i.test(raw)
        ? lang === 'en'
          ? 'Vendor onboarding'
          : '供應商導入'
        : lang === 'en'
          ? 'General intake'
          : '一般進線';

  const missing: string[] = [];
  if (!/\$|usd|twd|元|budget|預算/i.test(raw)) {
    missing.push(lang === 'en' ? 'Budget range' : '預算區間');
  }
  if (!/\d{2,4}[-/年]?\d{1,2}/.test(raw) && !/q[1-4]|quarter|季度/i.test(raw)) {
    missing.push(lang === 'en' ? 'Target timeline' : '目標時程');
  }
  if (!/@|[\w.-]+@[\w.-]+\.\w+/.test(raw)) {
    missing.push(lang === 'en' ? 'Contact email (in thread)' : '聯絡信箱（串內）');
  }

  return { intent, urgency, missing };
}

export default function WorkflowIntakeDemo({ className = '' }: { className?: string }) {
  const { lang, t } = useLanguage();
  const [input, setInput] = useState(
    lang === 'en'
      ? `Hi — need pricing for 120 seats by EOD Thursday. Legal wants SSO + audit logs. Budget band $40–55k ARR.`
      : `您好，需在週四下班前取得約 120 席報價。法遵要求 SSO 與稽核日誌。預算約 40–55 萬台幣級。`
  );
  const [out, setOut] = useState<ReturnType<typeof analyzeIntake> | null>(null);

  const run = () => {
    setOut(analyzeIntake(input, lang));
  };

  return (
    <div className={`my-10 border border-[#1C1917]/15 bg-[#FAF6EF] p-6 lg:p-8 ${className}`}>
      <p className="font-mono-data text-[10px] text-[#C9A84C] tracking-[0.2em] uppercase mb-2">
        {t('Micro-demo', '微體驗')}
      </p>
      <h3 className="font-display text-xl text-[#1C1917] mb-2">
        {t('Paste a messy inbound request', '貼上一則雜亂的進線需求')}
      </h3>
      <p className="font-body text-sm text-[#1C1917]/55 mb-4">
        {t(
          'Heuristic demo only — shows the shape of agent-assisted triage, not production accuracy.',
          '啟發式示範——展示 Agent 輔助分流的「形狀」，非正式環境準確度。'
        )}
      </p>
      <Textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        rows={5}
        className="font-mono text-sm bg-white border-[#1C1917]/20 mb-4"
      />
      <Button
        type="button"
        onClick={run}
        className="bg-[#1C1917] text-[#FAF6EF] hover:bg-[#C9A84C] hover:text-[#1C1917] mb-6"
      >
        {t('Run triage', '執行分流')}
      </Button>
      {out && (
        <div className="border-l-2 border-[#C9A84C] pl-4 font-body text-sm text-[#1C1917]/80 leading-relaxed space-y-2">
          <p>
            {lang === 'en' ? (
              <>
                Classified as <strong className="text-[#1C1917]">{out.intent}</strong> with{' '}
                <strong className="text-[#1C1917]">{out.urgency}</strong> urgency.
              </>
            ) : (
              <>
                分類：<strong className="text-[#1C1917]">{out.intent}</strong>；急迫性{' '}
                <strong className="text-[#1C1917]">{out.urgency}</strong>。
              </>
            )}
          </p>
          <p>
            {lang === 'en'
              ? `Next: route to CPQ owner. Checklist: ${out.missing.length ? out.missing.join(', ') : 'final approval only'}.`
              : `下一步：轉交 CPQ／負責人。檢核：${out.missing.length ? out.missing.join('、') : '僅剩主管核准'}。`}
          </p>
        </div>
      )}
    </div>
  );
}
