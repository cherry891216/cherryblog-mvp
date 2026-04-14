/**
 * BlogPostDetail — Kintsugi Gold
 * Individual blog post page with markdown rendering
 */
import { useLanguage } from '@/contexts/LanguageContext';
import { Streamdown } from 'streamdown';
import { Calendar, Clock, Tag, ArrowLeft } from 'lucide-react';
import { BlogPost } from '@/data/blogPosts';
import RoiCalculator from '@/components/RoiCalculator';
import WorkflowIntakeDemo from '@/components/WorkflowIntakeDemo';
import BuildPublicTimeline from '@/components/BuildPublicTimeline';
import SecurityComplianceStrip from '@/components/SecurityComplianceStrip';

interface BlogPostDetailProps {
  post: BlogPost;
  onBack: () => void;
}

export default function BlogPostDetail({ post, onBack }: BlogPostDetailProps) {
  const { lang } = useLanguage();

  const title = lang === 'en' ? post.title_en : post.title_zh;
  const content = lang === 'en' ? post.content_en : post.content_zh;

  return (
    <article className="min-h-screen bg-[#FAF6EF]">
      {/* Header with back button */}
      <div className="sticky top-0 z-40 bg-[#FAF6EF]/95 backdrop-blur border-b border-[#C9A84C]/20 py-4">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-[#1C1917] hover:text-[#C9A84C] transition-colors"
          >
            <ArrowLeft size={18} />
            <span className="font-body text-sm">{lang === 'en' ? 'Back to Blog' : '返回部落格'}</span>
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-4xl mx-auto px-6 lg:px-12 py-16">

        {/* Meta info */}
        <div className="mb-8 pb-8 border-b border-[#C9A84C]/20">
          <h1 className="font-display text-4xl lg:text-5xl font-light text-[#1C1917] mb-6 leading-tight">
            {title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#1C1917]/60">
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-[#C9A84C]" />
              <span className="font-body">{post.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-[#C9A84C]" />
              <span className="font-body">
                {lang === 'en' ? `${post.readTime} min read` : `${post.readTime} 分鐘閱讀`}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono-data text-xs text-[#C9A84C] tracking-widest uppercase">
                {post.category}
              </span>
            </div>
          </div>
        </div>

        {/* Article content */}
        <div className="prose prose-lg max-w-none mb-12">
          <Streamdown className="font-body text-[#1C1917]/80 leading-relaxed">
            {content}
          </Streamdown>
        </div>

        {post.embeds?.includes('roi_calculator') && <RoiCalculator />}
        {post.embeds?.includes('workflow_demo') && <WorkflowIntakeDemo />}
        {post.embeds?.includes('build_timeline') && <BuildPublicTimeline />}
        {post.embeds?.includes('security_strip') && (
          <div className="my-10">
            <SecurityComplianceStrip compact />
          </div>
        )}

        {/* Tags */}
        <div className="py-8 border-t border-[#C9A84C]/20">
          <div className="flex flex-wrap items-center gap-3">
            <Tag size={16} className="text-[#C9A84C]" />
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 border border-[#C9A84C]/30 text-[#C9A84C] font-body text-xs tracking-wide hover:border-[#C9A84C] hover:bg-[#C9A84C]/5 transition-all cursor-pointer"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Author info */}
        <div className="mt-12 pt-8 border-t border-[#C9A84C]/20">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-[#C9A84C]/20 flex items-center justify-center shrink-0">
              <span className="font-display text-lg font-bold text-[#C9A84C]">
                {post.author.charAt(0)}
              </span>
            </div>
            <div>
              <p className="font-body font-bold text-[#1C1917] mb-1">{post.author}</p>
              <p className="font-body text-sm text-[#1C1917]/60">
                {lang === 'en'
                  ? 'Founder of overwork.ai. Building the code that ends the era of silence.'
                  : 'overwork.ai 創辦人。寫下終結沉默時代的程式碼。'}
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 p-8 bg-[#1C1917] text-[#FAF6EF]">
          <p className="font-body text-sm mb-4">
            {lang === 'en'
              ? 'Ready to transform your workplace? Start with the Linguistic Shield — or see throughput, security, and ROI on the pitch page.'
              : '準備好改變您的職場了嗎？從語言盾牌開始——或在論述頁查看吞吐量、資安與 ROI。'}
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="/#pricing"
              className="inline-block px-6 py-3 bg-[#C9A84C] text-[#1C1917] font-body text-sm font-bold tracking-wide hover:bg-[#E8C97A] transition-colors"
            >
              {lang === 'en' ? 'View Pricing' : '查看定價'}
            </a>
            <a
              href="/pitch"
              className="inline-block px-6 py-3 border border-[#FAF6EF]/30 text-[#FAF6EF] font-body text-sm tracking-wide hover:border-[#C9A84C] hover:text-[#C9A84C] transition-colors"
            >
              {lang === 'en' ? 'Pitch — architecture & security' : '論述頁 — 架構與資安'}
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
