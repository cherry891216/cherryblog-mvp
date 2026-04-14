/**
 * Investor / enterprise pitch surface — architecture, security, dual CTAs
 */
import { Link } from 'wouter';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ArchitectureDiagram from '@/components/ArchitectureDiagram';
import SecurityComplianceStrip from '@/components/SecurityComplianceStrip';
import RoiCalculator from '@/components/RoiCalculator';
import WorkflowIntakeDemo from '@/components/WorkflowIntakeDemo';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Pitch() {
  const { lang, t } = useLanguage();

  return (
    <div className="min-h-screen bg-[#FAF6EF]">
      <Navbar />

      <section className="pt-28 pb-16 lg:pt-36 lg:pb-24 px-6 lg:px-12 bg-gradient-to-b from-[#FAF6EF] to-white border-b border-[#C9A84C]/15">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-px bg-[#C9A84C]" />
            <span className="font-mono-data text-xs text-[#C9A84C] tracking-[0.25em] uppercase">
              {t('Pitch & proof', '論述與證據')}
            </span>
            <div className="w-8 h-px bg-[#C9A84C]" />
          </div>
          <h1 className="font-display text-4xl lg:text-5xl font-light text-[#1C1917] mb-6 leading-tight">
            {lang === 'en' ? (
              <>
                Throughput, <em className="text-[#C9A84C]">governance</em>, and numbers investors can stress-test
              </>
            ) : (
              <>
                投資人可壓力測試的
                <em className="text-[#C9A84C]"> 吞吐量、治理與數字</em>
              </>
            )}
          </h1>
          <p className="font-body text-[#1C1917]/60 max-w-2xl mx-auto mb-10 leading-relaxed">
            {t(
              'This page exists because B2B and VC diligence ask the same questions: where is the bottleneck in hours, what is your security posture, and what happens when the agent is wrong?',
              'B2B 與創投盡職調查問的是同一件事：瓶頸以小時計在哪、資安姿態為何、以及當 Agent 出錯時會發生什麼？',
            )}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/#contact"
              className="inline-flex justify-center px-8 py-3.5 bg-[#1C1917] text-[#FAF6EF] font-body text-sm font-semibold tracking-wide hover:bg-[#C9A84C] hover:text-[#1C1917] transition-colors"
            >
              {t(
                'Book a 15-min consult — tailor your automation workflow',
                '預約 15 分鐘諮詢，量身打造自動化流程',
              )}
            </a>
            <a
              href="mailto:cherry@overwork.ai?subject=Roadmap%20%26%20market%20brief"
              className="inline-flex justify-center px-8 py-3.5 border border-[#C9A84C] text-[#1C1917] font-body text-sm tracking-wide hover:bg-[#C9A84C]/10 transition-colors"
            >
              {t(
                'Request roadmap & market analysis deck (investors)',
                '索取產品路線圖與市場分析簡報（投資人）',
              )}
            </a>
          </div>
          <p className="mt-6 font-mono-data text-[10px] text-[#1C1917]/40 uppercase tracking-widest">
            <Link href="/docs" className="text-[#C9A84C] hover:underline underline-offset-4">
              {t('Integration docs →', '整合文件 →')}
            </Link>
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 px-6 lg:px-12 max-w-5xl mx-auto">
        <h2 className="font-display text-2xl lg:text-3xl text-[#1C1917] mb-8 text-center">
          {t('Technical moat (how the system is wired)', '技術護城河（系統如何串接）')}
        </h2>
        <ArchitectureDiagram />
      </section>

      <section className="py-12 px-6 lg:px-12 max-w-5xl mx-auto">
        <SecurityComplianceStrip />
      </section>

      <section className="py-16 lg:py-24 px-6 lg:px-12 max-w-4xl mx-auto border-t border-[#C9A84C]/15">
        <h2 className="font-display text-2xl lg:text-3xl text-[#1C1917] mb-4 text-center">
          {t('Model the coordination tax', '為「協調稅」建模')}
        </h2>
        <p className="font-body text-sm text-[#1C1917]/55 text-center mb-8 max-w-xl mx-auto">
          {t(
            'Adjust inputs to match your ops review — the point is a shared spreadsheet, not magic.',
            '依營運檢討調整輸入——重點是可共享的推算，而不是魔法。',
          )}
        </p>
        <RoiCalculator />
        <WorkflowIntakeDemo />
      </section>

      <Footer />
    </div>
  );
}
