/**
 * BlogSearchFilter — Kintsugi Gold
 * Search and filter controls for blog posts
 * Supports keyword search, category filtering, and tag selection
 */
import { useLanguage } from '@/contexts/LanguageContext';
import { Search, X } from 'lucide-react';

interface BlogSearchFilterProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
  selectedTags: string[];
  onTagToggle: (tag: string) => void;
  allCategories: string[];
  allTags: string[];
  hasActiveFilters: boolean;
  onClearFilters: () => void;
  resultCount: number;
}

export default function BlogSearchFilter({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedTags,
  onTagToggle,
  allCategories,
  allTags,
  hasActiveFilters,
  onClearFilters,
  resultCount,
}: BlogSearchFilterProps) {
  const { lang, t } = useLanguage();

  return (
    <div className="mb-12 space-y-6">
      {/* Search bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C9A84C] size-5" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={lang === 'en' ? 'Search articles...' : '搜尋文章...'}
          className="w-full pl-12 pr-4 py-3.5 border border-[#C9A84C]/30 bg-white text-[#1C1917] font-body text-sm placeholder:text-[#1C1917]/40 focus:outline-none focus:border-[#C9A84C] focus:ring-1 focus:ring-[#C9A84C]/20 transition-all"
        />
      </div>

      {/* Category filter */}
      <div>
        <label className="block font-mono-data text-xs text-[#1C1917] tracking-widest uppercase mb-3">
          {lang === 'en' ? 'Category' : '分類'}
        </label>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onCategoryChange(null)}
            className={`px-4 py-2 border font-body text-sm transition-all ${
              selectedCategory === null
                ? 'bg-[#C9A84C] border-[#C9A84C] text-[#1C1917] font-semibold'
                : 'border-[#1C1917]/20 text-[#1C1917]/70 hover:border-[#C9A84C]/50'
            }`}
          >
            {lang === 'en' ? 'All' : '全部'}
          </button>
          {allCategories.map((category) => (
            <button
              key={category}
              onClick={() => onCategoryChange(selectedCategory === category ? null : category)}
              className={`px-4 py-2 border font-body text-sm transition-all ${
                selectedCategory === category
                  ? 'bg-[#C9A84C] border-[#C9A84C] text-[#1C1917] font-semibold'
                  : 'border-[#1C1917]/20 text-[#1C1917]/70 hover:border-[#C9A84C]/50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Tag filter */}
      <div>
        <label className="block font-mono-data text-xs text-[#1C1917] tracking-widest uppercase mb-3">
          {lang === 'en' ? 'Tags' : '標籤'}
        </label>
        <div className="flex flex-wrap gap-2">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => onTagToggle(tag)}
              className={`px-3 py-1.5 border font-body text-xs transition-all ${
                selectedTags.includes(tag)
                  ? 'bg-[#C9A84C] border-[#C9A84C] text-[#1C1917] font-semibold'
                  : 'border-[#1C1917]/20 text-[#1C1917]/70 hover:border-[#C9A84C]/50'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Active filters and results */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4 border-t border-[#1C1917]/10">
        <div className="text-sm text-[#1C1917]/60 font-body">
          {lang === 'en'
            ? `Found ${resultCount} article${resultCount !== 1 ? 's' : ''}`
            : `找到 ${resultCount} 篇文章`}
        </div>

        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="flex items-center gap-2 px-4 py-2 border border-[#C9A84C]/50 text-[#C9A84C] font-body text-sm hover:bg-[#C9A84C]/5 transition-all"
          >
            <X size={16} />
            {lang === 'en' ? 'Clear Filters' : '清除篩選'}
          </button>
        )}
      </div>
    </div>
  );
}
