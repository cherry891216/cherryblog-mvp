import { useLanguage } from '@/contexts/LanguageContext';
import { Shield } from 'lucide-react';

const items = [
  {
    en: 'Encryption in transit (TLS) and at rest for tenant artifacts',
    zh: '傳輸（TLS）與靜態加密（租戶產物）',
  },
  {
    en: 'GDPR-aligned posture: minimization, purpose limitation, erasure requests as a first-class backlog item',
    zh: '符合 GDPR 精神的設計：最小化、目的限制、刪除請求列為一等需求',
  },
  {
    en: 'Secrets outside prompts; short-lived tokens for tool calls',
    zh: '密鑰不進提示詞；工具呼叫使用短效權杖',
  },
  {
    en: 'Logging that answers "who approved what artifact, when" for audits',
    zh: '可回答稽核：「誰在何時核准了哪份產物」之日誌',
  },
];

export default function SecurityComplianceStrip({ compact = false }: { compact?: boolean }) {
  const { lang, t } = useLanguage();

  return (
    <div
      className={`border border-[#C9A84C]/35 bg-[#1C1917] text-[#FAF6EF] ${compact ? 'p-5' : 'p-8'}`}
    >
      <div className="flex items-center gap-3 mb-4">
        <Shield className="w-5 h-5 text-[#C9A84C]" aria-hidden />
        <span className="font-mono-data text-xs text-[#C9A84C] tracking-[0.2em] uppercase">
          {t('Security first', 'Security First')}
        </span>
      </div>
      <p className="font-body text-sm text-[#FAF6EF]/70 mb-4 leading-relaxed">
        {t(
          'B2B buyers do not reward mystery. They reward explicit controls.',
          'B2B 買方不獎勵神祕，而獎勵可指認的控制措施。',
        )}
      </p>
      <ul className="space-y-2">
        {items.map((it) => (
          <li key={it.en} className="flex gap-2 text-sm text-[#FAF6EF]/80">
            <span className="text-[#C9A84C] shrink-0">▸</span>
            <span>{lang === 'en' ? it.en : it.zh}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
