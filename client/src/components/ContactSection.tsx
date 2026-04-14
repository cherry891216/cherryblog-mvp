/**
 * ContactSection — Kintsugi Gold
 * Interactive contact form with waitlist, social links
 * Light cream background
 */
import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from 'sonner';

export default function ContactSection() {
  const { lang, t } = useLanguage();
  const [form, setForm] = useState({ name: '', email: '', type: 'general', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const contactTypes = [
    { value: 'general', en: 'General Inquiry', zh: '一般詢問' },
    { value: 'b2b', en: '15-min automation consult (B2B)', zh: '15 分鐘自動化諮詢（B2B）' },
    { value: 'investor', en: 'Investor — roadmap deck', zh: '投資人 — 路線圖簡報' },
    { value: 'partnership', en: 'Partnership', zh: '合作洽談' },
    { value: 'waitlist', en: 'Join Waitlist', zh: '加入候補名單' },
    { value: 'media', en: 'Media / Press', zh: '媒體採訪' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) {
      toast.error(t('Please fill in your name and email.', '請填寫姓名和電子郵件。'));
      return;
    }
    setSubmitted(true);
    toast.success(
      t(
        `Thank you, ${form.name}! I'll be in touch soon.`,
        `謝謝您，${form.name}！我會盡快與您聯繫。`
      ),
      { duration: 5000 }
    );
  };

  return (
    <section id="contact" className="py-24 lg:py-36 bg-[#FAF6EF]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">

          {/* Left: intro */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-[#C9A84C]" />
              <span className="font-mono-data text-xs text-[#C9A84C] tracking-[0.25em] uppercase">
                {t('Connect', '聯繫我')}
              </span>
            </div>

            <h2 className="font-display text-4xl lg:text-5xl font-light text-[#1C1917] leading-tight mb-6">
              {lang === 'en' ? (
                <>Let's <em className="text-[#C9A84C] font-medium">Write</em><br />the Code Together</>
              ) : (
                <>讓我們一起<br /><em className="text-[#C9A84C] font-medium">寫下</em>這段程式碼</>
              )}
            </h2>

            <p className="font-body text-[#1C1917]/65 leading-relaxed mb-10">
              {t(
                'Whether you\'re an investor who sees the opportunity, a survivor who needs the shield, or a company ready to lead — I want to hear from you.',
                '無論您是看到機會的投資人、需要盾牌的倖存者，還是準備引領未來的企業——我都想聽到您的聲音。'
              )}
            </p>

            {/* Quote */}
            <div className="border-l-2 border-[#C9A84C] pl-6 mb-10">
              <p className="font-display text-xl italic text-[#1C1917]/70 leading-relaxed">
                {t(
                  '"Writing the code that ends the era of silence."',
                  '「寫下終結沉默時代的程式碼。」'
                )}
              </p>
            </div>

            {/* Social / contact links */}
            <div className="space-y-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
              >
                <div className="w-8 h-8 border border-[#C9A84C]/40 flex items-center justify-center group-hover:bg-[#C9A84C]/10 transition-colors">
                  <svg className="w-4 h-4 text-[#C9A84C]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </div>
                <span className="font-body text-sm text-[#1C1917]/65 group-hover:text-[#C9A84C] transition-colors">
                  LinkedIn — Cherry Shen
                </span>
              </a>

              <a
                href="mailto:cherry@overwork.ai"
                className="flex items-center gap-3 group"
              >
                <div className="w-8 h-8 border border-[#C9A84C]/40 flex items-center justify-center group-hover:bg-[#C9A84C]/10 transition-colors">
                  <svg className="w-4 h-4 text-[#C9A84C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="font-body text-sm text-[#1C1917]/65 group-hover:text-[#C9A84C] transition-colors">
                  cherry@overwork.ai
                </span>
              </a>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 border border-[#C9A84C]/40 flex items-center justify-center">
                  <svg className="w-4 h-4 text-[#C9A84C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span className="font-body text-sm text-[#1C1917]/65">
                  {t('Hsinchu, Taiwan · Global', '新竹，台灣 · 全球')}
                </span>
              </div>
            </div>
          </div>

          {/* Right: contact form */}
          <div>
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16">
                <div className="w-16 h-16 rounded-full border-2 border-[#C9A84C] flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-[#C9A84C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-display text-2xl text-[#1C1917] mb-3">
                  {t('Message Received', '訊息已收到')}
                </h3>
                <p className="font-body text-sm text-[#1C1917]/60 mb-6">
                  {t(
                    'Thank you for reaching out. I\'ll respond within 24 hours.',
                    '感謝您的聯繫。我將在 24 小時內回覆。'
                  )}
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="font-body text-xs text-[#C9A84C] underline underline-offset-4"
                >
                  {t('Send another message', '再發送一則訊息')}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Type selector */}
                <div>
                  <label className="font-mono-data text-xs text-[#1C1917]/50 tracking-widest uppercase block mb-2">
                    {t('I\'m reaching out as a...', '我是以...身份聯繫')}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {contactTypes.map((ct) => (
                      <button
                        key={ct.value}
                        type="button"
                        onClick={() => setForm({ ...form, type: ct.value })}
                        className={`px-3 py-1.5 font-body text-xs border transition-all duration-200 ${
                          form.type === ct.value
                            ? 'bg-[#C9A84C] border-[#C9A84C] text-[#1C1917] font-bold'
                            : 'border-[#1C1917]/20 text-[#1C1917]/60 hover:border-[#C9A84C] hover:text-[#C9A84C]'
                        }`}
                      >
                        {lang === 'en' ? ct.en : ct.zh}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name */}
                <div>
                  <label className="font-mono-data text-xs text-[#1C1917]/50 tracking-widest uppercase block mb-2">
                    {t('Name', '姓名')}
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={t('Your name', '您的姓名')}
                    className="w-full border border-[#1C1917]/20 bg-transparent px-4 py-3 font-body text-sm text-[#1C1917] placeholder:text-[#1C1917]/35 focus:outline-none focus:border-[#C9A84C] transition-colors"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="font-mono-data text-xs text-[#1C1917]/50 tracking-widest uppercase block mb-2">
                    {t('Email', '電子郵件')}
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder={t('your@email.com', 'your@email.com')}
                    className="w-full border border-[#1C1917]/20 bg-transparent px-4 py-3 font-body text-sm text-[#1C1917] placeholder:text-[#1C1917]/35 focus:outline-none focus:border-[#C9A84C] transition-colors"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="font-mono-data text-xs text-[#1C1917]/50 tracking-widest uppercase block mb-2">
                    {t('Message', '訊息')}
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={4}
                    placeholder={t(
                      'Tell me about your interest in overwork.ai...',
                      '告訴我您對 overwork.ai 的興趣...'
                    )}
                    className="w-full border border-[#1C1917]/20 bg-transparent px-4 py-3 font-body text-sm text-[#1C1917] placeholder:text-[#1C1917]/35 focus:outline-none focus:border-[#C9A84C] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#1C1917] text-[#FAF6EF] font-body text-sm tracking-wide hover:bg-[#C9A84C] hover:text-[#1C1917] transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  {t('Send Message', '發送訊息')}
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
