/**
 * Docs-as-marketing — API-shaped integration manual for enterprise readiness
 */
import { Link } from 'wouter';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function Docs() {
  const { lang, t } = useLanguage();

  return (
    <div className="min-h-screen bg-[#FAF6EF]">
      <Navbar />

      <div className="pt-28 pb-12 px-6 lg:px-12 max-w-4xl mx-auto">
        <Link
          href="/"
          className="font-body text-sm text-[#C9A84C] hover:underline underline-offset-4 mb-8 inline-block"
        >
          ← {t('Home', '首頁')}
        </Link>
        <div className="mb-10">
          <p className="font-mono-data text-xs text-[#C9A84C] tracking-[0.2em] uppercase mb-3">
            {t('Docs', '文件')}
          </p>
          <h1 className="font-display text-4xl font-light text-[#1C1917] mb-4">
            {t('Integration manual (v0)', '整合手冊（v0）')}
          </h1>
          <p className="font-body text-[#1C1917]/60 leading-relaxed">
            {t(
              'Early-stage products win enterprise trust with crisp boundaries. This reference describes authentication, webhooks, and data handling expectations — the same surface area a security review will open first.',
              '早期產品用清楚的邊界赢得企業信任。本參考描述驗證、Webhook 與資料處理預期——也是資安審查最先打開的面。',
            )}
          </p>
        </div>

        <Tabs defaultValue="auth" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-[#1C1917]/5 border border-[#C9A84C]/20">
            <TabsTrigger value="auth" className="font-mono-data text-[10px] uppercase tracking-wider">
              {t('Auth', '驗證')}
            </TabsTrigger>
            <TabsTrigger value="api" className="font-mono-data text-[10px] uppercase tracking-wider">
              API
            </TabsTrigger>
            <TabsTrigger value="webhooks" className="font-mono-data text-[10px] uppercase tracking-wider">
              {t('Webhooks', 'Webhooks')}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="auth" className="mt-6 border border-[#1C1917]/10 bg-white p-6 prose prose-sm max-w-none font-body text-[#1C1917]/80">
            <h3 className="font-display text-lg text-[#1C1917] mt-0">
              {t('Tenant-scoped API keys', '租戶範圍 API 金鑰')}
            </h3>
            <p>
              {t(
                'Keys are issued per environment (sandbox / production). Rotate on a defined schedule; old keys stop working after the overlap window.',
                '金鑰依環境（沙盒／正式）發放；在重疊窗口後舊金鑰失效，請依排程輪替。',
              )}
            </p>
            <pre className="bg-[#1C1917] text-[#FAF6EF] p-4 text-xs overflow-x-auto font-mono">
              {`Authorization: Bearer <OVERWORK_API_KEY>
X-Tenant-Id: <TENANT_UUID>`}
            </pre>
          </TabsContent>

          <TabsContent value="api" className="mt-6 border border-[#1C1917]/10 bg-white p-6 prose prose-sm max-w-none font-body text-[#1C1917]/80">
            <h3 className="font-display text-lg text-[#1C1917] mt-0">
              {t('Example: submit intake artifact', '範例：提交進線產物')}
            </h3>
            <p className="text-sm">
              {t('POST JSON body — server validates schema before any model call.', 'POST JSON——伺服器會在任何模型呼叫前先驗證 schema。')}
            </p>
            <pre className="bg-[#1C1917] text-[#FAF6EF] p-4 text-xs overflow-x-auto font-mono">
              {`POST /v1/intake/artifacts
Content-Type: application/json

{
  "source": "email_forward",
  "raw_text": "...",
  "metadata": { "thread_id": "..." }
}`}
            </pre>
            <p className="text-sm">
              {t('Response includes structured fields + confidence + citations when available.', '回傳包含結構化欄位、信心度與可得之引用來源。')}
            </p>
          </TabsContent>

          <TabsContent value="webhooks" className="mt-6 border border-[#1C1917]/10 bg-white p-6 prose prose-sm max-w-none font-body text-[#1C1917]/80">
            <h3 className="font-display text-lg text-[#1C1917] mt-0">
              {t('Outbound events', '外送事件')}
            </h3>
            <ul className="text-sm space-y-2 list-disc pl-5">
              <li>
                <code className="text-[#C9A84C]">intake.classified</code> —{' '}
                {t('structured triage complete', '結構化分流完成')}
              </li>
              <li>
                <code className="text-[#C9A84C]">approval.required</code> —{' '}
                {t('human gate opened', '人工關卡已開啟')}
              </li>
              <li>
                <code className="text-[#C9A84C]">audit.stamped</code> —{' '}
                {t('artifact hash recorded', '產物雜湊已存證')}
              </li>
            </ul>
            <p className="text-sm">
              {t(
                'Verify signatures with the signing secret from the dashboard; reject replays via timestamp skew.',
                '以控制台提供的簽章密鑰驗簽；以時間戳拒絕重放。',
              )}
            </p>
          </TabsContent>
        </Tabs>

        <div className="mt-12 p-6 border border-[#C9A84C]/30 bg-[#1C1917] text-[#FAF6EF]">
          <p className="font-body text-sm text-[#FAF6EF]/80 mb-4">
            {t(
              'Need a formal security questionnaire or DPA template? Mention it in your message — we prioritize enterprise readiness.',
              '需要正式資安問卷或 DPA 範本？在訊息中註明——我們優先處理企業就緒需求。',
            )}
          </p>
          <a
            href="/#contact"
            className="inline-block px-6 py-3 bg-[#C9A84C] text-[#1C1917] font-body text-sm font-bold hover:bg-[#E8C97A] transition-colors"
          >
            {t('Contact', '聯繫')}
          </a>
        </div>
      </div>

      <Footer />
    </div>
  );
}
