/**
 * GuestbookSection — Kintsugi Gold
 * Interactive visitor guestbook — messages stored in localStorage
 * Encourages visitor engagement and community building
 */
import { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from 'sonner';

interface Message {
  id: string;
  name: string;
  text: string;
  type: string;
  timestamp: string;
}

const MESSAGE_TYPES_EN = ['Survivor', 'Investor', 'Ally', 'Researcher', 'Founder', 'Other'];
const MESSAGE_TYPES_ZH = ['倖存者', '投資人', '支持者', '研究者', '創辦人', '其他'];

const SEED_MESSAGES: Message[] = [
  {
    id: '1',
    name: 'Sarah K.',
    text: 'Finally, someone is building what we desperately needed. The linguistic shield concept is revolutionary.',
    type: 'Survivor',
    timestamp: '2025-03-15',
  },
  {
    id: '2',
    name: 'Marcus T.',
    text: 'As an ESG analyst, this is exactly the kind of measurable framework the industry has been missing.',
    type: 'Investor',
    timestamp: '2025-03-20',
  },
  {
    id: '3',
    name: 'Dr. Lin W.',
    text: 'The intersection of NLP and labor law is genuinely unexplored territory. Cherry is pioneering something important.',
    type: 'Researcher',
    timestamp: '2025-03-28',
  },
];

export default function GuestbookSection() {
  const { lang, t } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [form, setForm] = useState({ name: '', text: '', type: 'Ally' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('cherry_guestbook');
    if (stored) {
      setMessages([...SEED_MESSAGES, ...JSON.parse(stored)]);
    } else {
      setMessages(SEED_MESSAGES);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.text.trim()) {
      toast.error(t('Please fill in your name and message.', '請填寫姓名和留言。'));
      return;
    }

    setSubmitting(true);
    const newMsg: Message = {
      id: Date.now().toString(),
      name: form.name,
      text: form.text,
      type: form.type,
      timestamp: new Date().toISOString().split('T')[0],
    };

    const stored = localStorage.getItem('cherry_guestbook');
    const existing = stored ? JSON.parse(stored) : [];
    const updated = [newMsg, ...existing];
    localStorage.setItem('cherry_guestbook', JSON.stringify(updated));

    setMessages([newMsg, ...messages]);
    setForm({ name: '', text: '', type: 'Ally' });
    setSubmitting(false);

    toast.success(
      t(
        `Thank you, ${newMsg.name}! Your voice has been heard.`,
        `謝謝您，${newMsg.name}！您的聲音已被聽見。`
      ),
      { duration: 4000 }
    );
  };

  const typeOptions = lang === 'en' ? MESSAGE_TYPES_EN : MESSAGE_TYPES_ZH;
  const typeOptionsEn = MESSAGE_TYPES_EN;

  return (
    <section className="py-24 bg-[#1C1917]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-px bg-[#C9A84C]" />
            <span className="font-mono-data text-xs text-[#C9A84C] tracking-[0.25em] uppercase">
              {t('Community Voices', '社群聲音')}
            </span>
            <div className="w-8 h-px bg-[#C9A84C]" />
          </div>
          <h2 className="font-display text-3xl lg:text-4xl font-light text-[#FAF6EF] mb-4">
            {lang === 'en' ? (
              <>Your Voice <em className="text-[#C9A84C]">Matters</em></>
            ) : (
              <>您的聲音<em className="text-[#C9A84C]">很重要</em></>
            )}
          </h2>
          <p className="font-body text-sm text-[#FAF6EF]/55 max-w-md mx-auto">
            {t(
              'Leave a message. Whether you\'ve been there, you believe in this mission, or you want to connect — your words are welcome here.',
              '留下您的訊息。無論您曾身歷其境、相信這個使命，或想要建立聯繫——您的話語在這裡受到歡迎。'
            )}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex flex-wrap gap-2 mb-2">
                {typeOptions.map((type, i) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setForm({ ...form, type: typeOptionsEn[i] })}
                    className={`px-3 py-1.5 font-body text-xs border transition-all duration-200 ${
                      form.type === typeOptionsEn[i]
                        ? 'bg-[#C9A84C] border-[#C9A84C] text-[#1C1917] font-bold'
                        : 'border-[#FAF6EF]/20 text-[#FAF6EF]/50 hover:border-[#C9A84C]/50 hover:text-[#C9A84C]'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>

              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder={t('Your name (or anonymous)', '您的姓名（或匿名）')}
                className="w-full border border-[#FAF6EF]/15 bg-transparent px-4 py-3 font-body text-sm text-[#FAF6EF] placeholder:text-[#FAF6EF]/30 focus:outline-none focus:border-[#C9A84C] transition-colors"
              />

              <textarea
                value={form.text}
                onChange={(e) => setForm({ ...form, text: e.target.value })}
                rows={4}
                placeholder={t(
                  'Share your thoughts, your story, or your support...',
                  '分享您的想法、您的故事或您的支持...'
                )}
                className="w-full border border-[#FAF6EF]/15 bg-transparent px-4 py-3 font-body text-sm text-[#FAF6EF] placeholder:text-[#FAF6EF]/30 focus:outline-none focus:border-[#C9A84C] transition-colors resize-none"
              />

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 border border-[#C9A84C] text-[#C9A84C] font-body text-sm tracking-wide hover:bg-[#C9A84C] hover:text-[#1C1917] transition-all duration-300 disabled:opacity-50"
              >
                {t('Leave Your Mark', '留下您的印記')}
              </button>
            </form>
          </div>

          {/* Messages */}
          <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
            {messages.slice(0, 10).map((msg) => (
              <div
                key={msg.id}
                className="border border-[#FAF6EF]/10 p-5 hover:border-[#C9A84C]/30 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-body text-sm font-bold text-[#FAF6EF]">{msg.name}</span>
                    <span className="font-mono-data text-[10px] text-[#C9A84C] border border-[#C9A84C]/40 px-2 py-0.5 tracking-widest uppercase">
                      {msg.type}
                    </span>
                  </div>
                  <span className="font-mono-data text-[10px] text-[#FAF6EF]/30">{msg.timestamp}</span>
                </div>
                <p className="font-body text-sm text-[#FAF6EF]/65 leading-relaxed">{msg.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
