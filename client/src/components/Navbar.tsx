/**
 * Navbar — Kintsugi Gold design system
 * Sticky top nav with language toggle, smooth scroll links
 * Light background: cream with gold accent
 */
import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [location, navigate] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const navLinks = [
    { href: '#about', label: t('About', '關於我'), isRoute: false },
    { href: '#product', label: t('The Shield', '語言盾牌'), isRoute: false },
    { href: '/blog', label: t('Blog', '部落格'), isRoute: true },
    { href: '/case-studies', label: t('Case Studies', '案例研究'), isRoute: true },
    { href: '/pitch', label: t('Pitch', '論述'), isRoute: true },
    { href: '/docs', label: t('Docs', '文件'), isRoute: true },
    { href: '#investor', label: t('Investors', '投資人'), isRoute: false },
    { href: '#pricing', label: t('Pricing', '定價'), isRoute: false },
    { href: '#contact', label: t('Connect', '聯繫'), isRoute: false },
  ];

  const handleNavClick = (link: typeof navLinks[0]) => {
    if (link.isRoute) {
      navigate(link.href);
    } else {
      const el = document.querySelector(link.href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#FAF6EF]/95 backdrop-blur-md shadow-sm border-b border-[#C9A84C]/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-16 lg:h-20">
        {/* Logo */}
        <button
          onClick={() => {
            if (location === '/') window.scrollTo({ top: 0, behavior: 'smooth' });
            else navigate('/');
          }}
          className="flex flex-col items-start group"
        >
          <span className="font-display text-xl lg:text-2xl font-semibold text-[#1C1917] leading-tight tracking-wide group-hover:text-[#C9A84C] transition-colors duration-300">
            Cherry Shen
          </span>
          <span className="font-mono-data text-[10px] text-[#C9A84C] tracking-[0.2em] uppercase leading-none">
            Price the Truth
          </span>
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link)}
              className={`font-body text-sm transition-colors duration-300 tracking-wide relative group ${
                location === link.href
                  ? 'text-[#C9A84C] font-semibold'
                  : 'text-[#1C1917]/70 hover:text-[#C9A84C]'
              }`}
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#C9A84C] group-hover:w-full transition-all duration-300" />
            </button>
          ))}

          {/* Language toggle */}
          <div className="flex items-center gap-1 ml-4 border border-[#C9A84C]/40 rounded-sm overflow-hidden">
            <button
              onClick={() => setLang('en')}
              className={`px-3 py-1.5 text-xs font-mono-data tracking-widest transition-all duration-200 ${
                lang === 'en'
                  ? 'bg-[#C9A84C] text-[#1C1917] font-bold'
                  : 'text-[#1C1917]/60 hover:text-[#C9A84C]'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang('zh')}
              className={`px-3 py-1.5 text-xs font-mono-data tracking-widest transition-all duration-200 ${
                lang === 'zh'
                  ? 'bg-[#C9A84C] text-[#1C1917] font-bold'
                  : 'text-[#1C1917]/60 hover:text-[#C9A84C]'
              }`}
            >
              中
            </button>
          </div>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center gap-3">
          <div className="flex items-center gap-0.5 border border-[#C9A84C]/40 rounded-sm overflow-hidden">
            <button
              onClick={() => setLang('en')}
              className={`px-2 py-1 text-xs font-mono-data transition-all ${
                lang === 'en' ? 'bg-[#C9A84C] text-[#1C1917]' : 'text-[#1C1917]/60'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang('zh')}
              className={`px-2 py-1 text-xs font-mono-data transition-all ${
                lang === 'zh' ? 'bg-[#C9A84C] text-[#1C1917]' : 'text-[#1C1917]/60'
              }`}
            >
              中
            </button>
          </div>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex flex-col gap-1.5 p-2"
          >
            <span className={`block w-6 h-0.5 bg-[#1C1917] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-[#1C1917] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-[#1C1917] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#FAF6EF]/98 backdrop-blur-md border-t border-[#C9A84C]/20 px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link)}
              className={`font-body text-base transition-colors text-left py-1 ${
                location === link.href
                  ? 'text-[#C9A84C] font-semibold'
                  : 'text-[#1C1917]/80 hover:text-[#C9A84C]'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
