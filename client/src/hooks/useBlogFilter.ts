import { useState, useMemo } from 'react';
import { BlogPost } from '@/data/blogPosts';

export function useBlogFilter(posts: BlogPost[]) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  // 獲取所有唯一的分類和標籤
  const allCategories = useMemo(() => {
    const categories = new Set(posts.map((p) => p.category));
    return Array.from(categories).sort();
  }, [posts]);

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    posts.forEach((p) => p.tags.forEach((tag) => tags.add(tag)));
    return Array.from(tags).sort();
  }, [posts]);

  // 篩選文章
  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      // 搜尋篩選（標題、摘要、內容）
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch =
        post.title_en.toLowerCase().includes(searchLower) ||
        post.title_zh.toLowerCase().includes(searchLower) ||
        post.excerpt_en.toLowerCase().includes(searchLower) ||
        post.excerpt_zh.toLowerCase().includes(searchLower);

      if (!matchesSearch) return false;

      // 分類篩選
      if (selectedCategory && post.category !== selectedCategory) return false;

      // 標籤篩選（如果選擇了標籤，文章必須包含所有選擇的標籤）
      if (selectedTags.length > 0) {
        const hasAllTags = selectedTags.every((tag) => post.tags.includes(tag));
        if (!hasAllTags) return false;
      }

      return true;
    });
  }, [posts, searchQuery, selectedCategory, selectedTags]);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory(null);
    setSelectedTags([]);
  };

  return {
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
  };
}
