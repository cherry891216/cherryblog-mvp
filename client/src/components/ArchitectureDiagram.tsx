import { useLanguage } from '@/contexts/LanguageContext';

export default function ArchitectureDiagram() {
  const { lang, t } = useLanguage();

  const nodes = [
    {
      id: 'edge',
      en: 'Edge / SSO',
      zh: '邊界／SSO',
      sub: 'JWT · session',
    },
    {
      id: 'orch',
      en: 'Orchestrator',
      zh: '編排層',
      sub: 'n8n · policy',
    },
    {
      id: 'agent',
      en: 'Agent runtime',
      zh: 'Agent 執行',
      sub: 'tools · MCP',
    },
    {
      id: 'vault',
      en: 'Data plane',
      zh: '資料平面',
      sub: 'encrypt · tenant',
    },
  ];

  return (
    <div className="border border-[#C9A84C]/30 bg-[#0A0F1E]/40 p-6 lg:p-10">
      <p className="font-mono-data text-[10px] text-[#C9A84C] tracking-[0.25em] uppercase mb-4">
        {t('Architecture (simplified)', '架構（簡化）')}
      </p>
      <div className="flex flex-col lg:flex-row lg:items-stretch gap-3 lg:gap-0">
        {nodes.map((n, i) => (
          <div key={n.id} className="flex flex-col lg:flex-row lg:items-center flex-1 min-w-0">
            <div className="flex-1 border border-[#FAF6EF]/20 bg-[#FAF6EF]/5 p-4 text-center lg:text-left">
              <p className="font-display text-sm text-[#FAF6EF]">{lang === 'en' ? n.en : n.zh}</p>
              <p className="font-mono-data text-[10px] text-[#C9A84C]/80 mt-1">{n.sub}</p>
            </div>
            {i < nodes.length - 1 && (
              <div
                className="hidden lg:flex items-center justify-center w-8 shrink-0 text-[#C9A84C]/50 text-lg"
                aria-hidden
              >
                →
              </div>
            )}
          </div>
        ))}
      </div>
      <p className="font-body text-xs text-[#FAF6EF]/45 mt-6 leading-relaxed">
        {t(
          'MCP exposes tools with scoped credentials; n8n handles deterministic workflows and retries; the agent never receives bulk exports by default.',
          'MCP 以限定憑證暴露工具；n8n 負責決定性流程與重試；Agent 預設不接收大量匯出。'
        )}
      </p>
    </div>
  );
}
