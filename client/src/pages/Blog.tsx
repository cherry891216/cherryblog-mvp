/**
 * Blog page — Kintsugi Gold
 * Blog listing and article detail view with search and filtering
 */
import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { blogPosts } from '@/data/blogPosts';
import { useBlogFilter } from '@/hooks/useBlogFilter';
import BlogPostDetail from '@/components/BlogPostDetail';
import BlogSearchFilter from '@/components/BlogSearchFilter';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

export default function Blog() {
  const { lang, t } = useLanguage();
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedTags,
    toggleTag,
    clearFilters,
    filteredPosts,
    allCategories,
    allTags,
  } = useBlogFilter(blogPosts);

  const selectedPost = selectedPostId ? blogPosts.find((p) => p.id === selectedPostId) : null;
  const hasActiveFilters = searchQuery || selectedCategory || selectedTags.length > 0;

  if (selectedPost) {
    return (
      <>
        <Navbar />
        <BlogPostDetail post={selectedPost} onBack={() => setSelectedPostId(null)} />
        <Footer />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF6EF]">
      <Navbar />

      {/* Hero section */}
      <section className="py-16 lg:py-24 bg-gradient-to-b from-[#FAF6EF] to-[#F5F0E8]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="w-8 h-px bg-[#C9A84C]" />
              <span className="font-mono-data text-xs text-[#C9A84C] tracking-[0.25em] uppercase">
                {t('Insights & Essays', '洞察與文章')}
              </span>
              <div className="w-8 h-px bg-[#C9A84C]" />
            </div>
            <h1 className="font-display text-4xl lg:text-5xl font-light text-[#1C1917] mb-4">
              {lang === 'en' ? (
                <>
                  Problems <em className="text-[#C9A84C]">Solved</em>, Not Just Features Shipped
                </>
              ) : (
                <>
                  解決了<em className="text-[#C9A84C]">什麼</em>，而不只是做了什麼功能
                </>
              )}
            </h1>
            <p className="font-body text-[#1C1917]/60 max-w-2xl mx-auto">
              {t(
                'B2B throughput, AI governance, and build-in-public execution — plus workplace integrity. Interactive demos and ROI models live inside select essays.',
                'B2B 吞吐量、AI 治理與公開迭代——以及職場誠信。部分文章內嵌互動示範與 ROI 模型。',
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Search and filter section */}
      <section className="py-12 lg:py-16 bg-white border-b border-[#C9A84C]/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <BlogSearchFilter
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            selectedTags={selectedTags}
            onTagToggle={toggleTag}
            allCategories={allCategories}
            allTags={allTags}
            hasActiveFilters={hasActiveFilters}
            onClearFilters={clearFilters}
            resultCount={filteredPosts.length}
          />
        </div>
      </section>

      {/* Blog posts grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {filteredPosts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => {
                const title = lang === 'en' ? post.title_en : post.title_zh;
                const excerpt = lang === 'en' ? post.excerpt_en : post.excerpt_zh;

                return (
                  <button
                    key={post.id}
                    onClick={() => setSelectedPostId(post.id)}
                    className="group text-left p-6 border border-[#C9A84C]/20 hover:border-[#C9A84C]/60 bg-white hover:bg-[#FAF6EF] transition-all duration-300"
                  >
                    {/* Featured badge */}
                    {post.featured === true && (
                      <div className="mb-4">
                        <span className="inline-block px-3 py-1 bg-[#C9A84C] text-[#1C1917] font-mono-data text-[10px] tracking-widest uppercase font-bold">
                          {lang === 'en' ? 'Featured' : '精選'}
                        </span>
                      </div>
                    )}

                    {/* Title */}
                    <h3 className="font-display text-lg font-light text-[#1C1917] mb-3 group-hover:text-[#C9A84C] transition-colors line-clamp-2">
                      {title}
                    </h3>

                    {/* Excerpt */}
                    <p className="font-body text-sm text-[#1C1917]/60 mb-4 line-clamp-2">
                      {excerpt}
                    </p>

                    {/* Meta */}
                    <div className="flex flex-wrap items-center gap-3 mb-4 text-xs text-[#1C1917]/50">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={14} />
                        <span>{lang === 'en' ? `${post.readTime} min` : `${post.readTime} 分鐘`}</span>
                      </div>
                    </div>

                    {/* Category */}
                    <div className="flex items-center justify-between">
                      <span className="font-mono-data text-[10px] text-[#C9A84C] tracking-widest uppercase">
                        {post.category}
                      </span>
                      <ArrowRight
                        size={16}
                        className="text-[#C9A84C] group-hover:translate-x-1 transition-transform"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="font-display text-2xl text-[#1C1917]/60 mb-2">
                {lang === 'en' ? 'No articles found' : '找不到文章'}
              </p>
              <p className="font-body text-[#1C1917]/40 mb-6">
                {lang === 'en'
                  ? 'Try adjusting your search or filters'
                  : '嘗試調整您的搜尋或篩選條件'}
              </p>
              <button
                onClick={clearFilters}
                className="px-6 py-3 border border-[#C9A84C] text-[#C9A84C] font-body text-sm font-semibold hover:bg-[#C9A84C]/5 transition-all"
              >
                {lang === 'en' ? 'Clear Filters' : '清除篩選'}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Subscribe CTA */}
      <section className="py-16 lg:py-24 bg-[#1C1917]">
        <div className="max-w-2xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-display text-3xl lg:text-4xl font-light text-[#FAF6EF] mb-4">
            {lang === 'en' ? 'Don\'t Miss an Insight' : '不要錯過任何洞察'}
          </h2>
          <p className="font-body text-[#FAF6EF]/60 mb-8">
            {lang === 'en'
              ? 'Get new articles delivered to your inbox when they publish.'
              : '當新文章發佈時，直接送到您的收件箱。'}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-sm mx-auto">
            <input
              type="email"
              placeholder={lang === 'en' ? 'your@email.com' : 'your@email.com'}
              className="flex-1 px-4 py-3 bg-transparent border border-[#FAF6EF]/20 text-[#FAF6EF] font-body text-sm placeholder:text-[#FAF6EF]/30 focus:outline-none focus:border-[#C9A84C] transition-colors"
            />
            <button className="px-6 py-3 bg-[#C9A84C] text-[#1C1917] font-body text-sm font-bold tracking-wide hover:bg-[#E8C97A] transition-colors">
              {lang === 'en' ? 'Subscribe' : '訂閱'}
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
