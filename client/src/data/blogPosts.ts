import {
  b2bBottleneckContent_EN,
  b2bBottleneckContent_ZH,
  buildInPublicContent_EN,
  buildInPublicContent_ZH,
  manusGovernanceContent_EN,
  manusGovernanceContent_ZH,
} from './strategyPostsContent';

export type BlogPostEmbed = 'roi_calculator' | 'workflow_demo' | 'build_timeline' | 'security_strip';

export interface BlogPost {
  id: string;
  slug: string;
  title_en: string;
  title_zh: string;
  excerpt_en: string;
  excerpt_zh: string;
  content_en: string;
  content_zh: string;
  author: string;
  date: string;
  readTime: number;
  category: string;
  tags: string[];
  featured: boolean;
  /** Optional interactive blocks rendered inside the article */
  embeds?: BlogPostEmbed[];
}

const workplacePUAContent_EN = `## Workplace PUA: The Silent Weapon You Need to Recognize

Pickup artist tactics have infiltrated corporate environments in ways most people don't recognize. What started as manipulative dating strategies has evolved into a sophisticated system of psychological control used to undermine talent, destroy confidence, and consolidate power in the workplace. This is **linguistic hacking** — and it's costing companies billions.

### What Is Workplace PUA?

Pickup artist (PUA) methodology relies on a core principle: systematically breaking down a person's sense of self-worth to make them more compliant and controllable. The tactics include:

- **Negging**: Disguised criticism masked as "just being honest" or "helping you improve"
- **Gaslighting**: Making someone question their own reality and perception
- **Love-bombing followed by withdrawal**: Creating emotional dependency through alternating praise and criticism
- **Isolation**: Subtly cutting off the target from allies and support networks
- **Authority exploitation**: Using hierarchical power to make manipulation feel inevitable

In the workplace, these tactics are weaponized differently than in dating contexts. They're deployed to:

1. Prevent talented employees from advancing
2. Extract maximum productivity while minimizing compensation
3. Create a culture of fear that discourages reporting
4. Build a loyal inner circle of psychologically dependent followers

### The Cost of Silence

A 2023 Workplace Bullying Institute study found that **76% of employees have witnessed or experienced workplace bullying**. Yet only a fraction of incidents are formally reported. Why? Because PUA tactics are designed to be **deniable**. The attacks are vague enough that when a victim tries to report them, they sound like personal grievances rather than systematic abuse.

Consider this real scenario: An employee is told "Your hands are too clean — you're not a real player here." This comment is:
- Ambiguous enough to deny
- Psychologically damaging (implying moral compromise is necessary for success)
- Impossible to prove without context
- Designed to make the victim feel isolated and "less than"

Multiply this by dozens of similar comments over months, and you have a sophisticated psychological attack that leaves no traditional evidence.

### Why Companies Ignore It

The financial impact is staggering. The American Psychological Association estimates that workplace toxicity costs U.S. companies **$223 billion annually** in:
- Turnover and recruitment costs
- Lost productivity
- Legal fees and settlements
- Healthcare costs (stress-related illness)
- Reputational damage

Yet most companies treat this as an HR problem rather than a **financial liability**. It doesn't appear on balance sheets. It's not quantified in ESG reports. And because PUA tactics are deniable, they're rarely prosecuted.

This is the fundamental gap: **We have billion-dollar tools to stop digital hackers, but nothing to defend against personal, verbal attacks.**

### How to Recognize Workplace PUA

The key is pattern recognition. A single comment might be ambiguous, but a **pattern of comments** reveals intent. Look for:

| Tactic | Example | Red Flag |
|--------|---------|----------|
| Negging | "You're smart for someone from your background" | Backhanded compliments that undermine confidence |
| Gaslighting | "That meeting never happened" or "You're too sensitive" | Denying reality to make you doubt yourself |
| Isolation | "Don't tell anyone, but..." followed by spreading rumors | Creating information asymmetry and dependency |
| Authority abuse | "If you were really committed, you'd work weekends" | Using power to normalize exploitation |
| Intermittent reinforcement | Praise followed by sudden criticism | Creating emotional volatility and compliance |

### What You Can Do

**Document everything.** The most powerful defense against PUA tactics is evidence. Specifically:

1. **Record the exact words** — Write down what was said, when, where, and who witnessed it
2. **Note the context** — What triggered the comment? What was the conversation about?
3. **Track the pattern** — How many similar comments have you received? Over what timeframe?
4. **Preserve digital records** — Screenshot emails, Slack messages, calendar invites
5. **Create a timeline** — When did this behavior start? Has it escalated?

This is where **overwork.ai** comes in. The Linguistic Shield protocol transforms these vague, hard-to-prove comments into structured legal evidence by:

- Analyzing semantic patterns to detect gaslighting and PUA tactics
- Mapping language to specific labor law violations
- Creating immutable, hashed evidence records
- Quantifying the psychological and financial damage

### The Bigger Picture

Workplace PUA isn't just an individual problem — it's a **systemic governance failure**. Companies that tolerate it:

- Lose their best talent to burnout and resignation
- Face legal exposure under labor laws and ESG standards
- Damage their reputation in an era of radical transparency
- Create cultures where innovation dies because people are too afraid to speak up

The solution isn't better HR training or anonymous surveys. It's **making toxic behavior financially accountable** through verifiable evidence and transparent reporting.

### Your Hands Don't Have to Be Clean

When I was hit with "Your hands are too clean," it was meant to shame me into moral compromise. But I reframed it: These hands are clean because they're writing the code that ends the era of silence.

If you're experiencing workplace PUA, you don't have to accept it as normal. You don't have to gaslight yourself into thinking it's your fault. And you don't have to suffer in silence.

**Price the truth. Document the evidence. Demand accountability.**`;

const workplacePUAContent_ZH = `## 職場 PUA：你需要認識的沉默武器

把妹藝術家的策略已經滲透到企業環境中，以大多數人無法識別的方式進行。起源於約會操縱策略的把妹術已經演變成一套精密的心理控制系統，用來削弱人才、摧毀信心，並在職場中鞏固權力。這就是**語言駭客**——它正在讓企業損失數十億美元。

### 什麼是職場 PUA？

把妹藝術（PUA）方法論依賴於一個核心原則：系統性地破壞一個人的自我價值感，使他們更加順從和可控。策略包括：

- **貶低（Negging）**：偽裝成「只是誠實」或「幫助你改進」的隱蔽批評
- **煤氣燈效應（Gaslighting）**：讓某人質疑自己的現實和感知
- **愛轟炸後冷遇**：通過交替的讚美和批評製造情感依賴
- **隔離**：微妙地切斷目標與盟友和支持網絡的聯繫
- **權力濫用**：利用階級權力使操縱顯得不可避免

在職場中，這些策略的部署方式與約會環境中不同。它們被用來：

1. 阻止有才華的員工晉升
2. 在最小化薪酬的情況下提取最大生產力
3. 創造一種恐懼文化，阻止舉報
4. 建立一個由心理依賴的追隨者組成的忠實內圈

### 沉默的代價

2023 年職場霸凌研究所的研究發現，**76% 的員工經歷過或目睹過職場霸凌**。然而，只有一小部分事件被正式舉報。為什麼？因為 PUA 策略被設計成**可否認的**。攻擊足夠模糊，以至於當受害者試圖舉報時，聽起來像是個人怨言，而不是系統性虐待。

考慮這個真實場景：一名員工被告知「你的手太乾淨了——你在這裡不是真正的玩家。」這句話：
- 足夠模糊以至於可以否認
- 心理上造成傷害（暗示道德妥協對成功是必要的）
- 沒有背景的話無法證明
- 旨在讓受害者感到孤立和「不如人」

將這個乘以數十個類似的評論，時間跨度數月，你就有了一個精密的心理攻擊，不留下傳統證據。

### 為什麼企業忽視它

財務影響是驚人的。美國心理學會估計，職場毒性每年讓美國企業損失 **2,230 億美元**，用於：
- 人員流失和招聘成本
- 生產力損失
- 法律費用和和解
- 醫療成本（與壓力相關的疾病）
- 聲譽損害

然而大多數企業將其視為人資問題，而不是**財務責任**。它不會出現在資產負債表上。它不會被量化在 ESG 報告中。由於 PUA 策略是可否認的，它們很少被起訴。

這是根本性的差距：**我們有數十億美元的工具來阻止數位駭客，卻沒有任何東西來防禦個人的語言攻擊。**

### 如何識別職場 PUA

關鍵是模式識別。單一評論可能是模糊的，但**一系列評論**會揭示意圖。注意：

| 策略 | 例子 | 危險信號 |
|------|------|---------|
| 貶低 | 「以你的背景來說，你很聰明」 | 貶低信心的虛偽讚美 |
| 煤氣燈效應 | 「那次會議從未發生過」或「你太敏感了」 | 否認現實以讓你懷疑自己 |
| 隔離 | 「別告訴任何人，但...」然後散播謠言 | 製造信息不對稱和依賴 |
| 權力濫用 | 「如果你真的有承諾，你會在週末工作」 | 利用權力規範化剝削 |
| 間歇性強化 | 讚美後突然批評 | 製造情感波動和順從 |

### 你可以做什麼

**記錄一切。** 對抗 PUA 策略的最強大防禦是證據。具體來說：

1. **記錄確切的措辭** — 寫下說了什麼、何時、何地以及誰見證了
2. **注意背景** — 什麼觸發了這個評論？對話是關於什麼的？
3. **追蹤模式** — 你收到了多少類似的評論？時間跨度是多少？
4. **保存數位記錄** — 截圖電子郵件、Slack 訊息、日曆邀請
5. **建立時間軸** — 這種行為何時開始的？它升級了嗎？

這就是 **overwork.ai** 的用武之地。語言盾牌協議通過以下方式將這些模糊、難以證明的評論轉化為結構化的法律證據：

- 分析語義模式以偵測煤氣燈效應和 PUA 策略
- 將語言映射到特定的勞動法違規
- 建立不可篡改的雜湊存證記錄
- 量化心理和財務傷害

### 更大的圖景

職場 PUA 不僅是個人問題——它是一個**系統性治理失敗**。容忍它的企業：

- 因倦怠和辭職而失去最優秀的人才
- 面臨勞動法和 ESG 標準下的法律風險
- 在激進透明的時代損害聲譽
- 創造一種文化，人們太害怕說出來，創新就會死亡

解決方案不是更好的人資培訓或匿名調查。它是**通過可驗證的證據和透明報告使有毒行為承擔財務責任**。

### 你的手不必保持乾淨

當我被告知「你的手太乾淨了」時，它的目的是讓我羞愧地進行道德妥協。但我重新定義了它：這雙手很乾淨，因為它們正在寫下終結沉默時代的程式碼。

如果你正在經歷職場 PUA，你不必接受它作為正常。你不必欺騙自己認為這是你的錯。你也不必在沉默中受苦。

**為真相定價。記錄證據。要求問責。**`;

export const blogPosts: BlogPost[] = [
  {
    id: '002',
    slug: 'b2b-order-cycle-40-percent-waste-ai-five-minutes',
    title_en: 'Which B2B Step Burns 40% of Ops Time—and How AI Collapses It to Five Minutes',
    title_zh: '傳統 B2B 流程中，哪個環節浪費了約四成人力？AI 如何把它縮到五分鐘',
    excerpt_en:
      'A problem-led analysis of coordination tax in quote-to-cash, and how constrained agents turn handoffs into measurable throughput—not feature trivia.',
    excerpt_zh:
      '以問題為導向，剖析報價到收款鏈上的協調稅；說明受範圍限制的 Agent 如何把交接變成可量測的吞吐量，而非功能堆砌。',
    content_en: b2bBottleneckContent_EN,
    content_zh: b2bBottleneckContent_ZH,
    author: 'Cherry Shen',
    date: '2026-04-10',
    readTime: 12,
    category: 'B2B & AI',
    tags: ['Quote-to-Cash', 'Throughput', 'Agent', 'ROI', 'Enterprise'],
    featured: true,
    embeds: ['roi_calculator', 'workflow_demo'],
  },
  {
    id: '003',
    slug: 'manus-vibe-coding-ai-agent-governance',
    title_en: 'Vibe Coding with Guardrails: Manus, Speed, and Keeping Enterprise Secrets Safe',
    title_zh: 'Vibe Coding 與護欄：用 Manus 快速開發時，如何避免 AI Agent 洩漏商業機密',
    excerpt_en:
      'How I use Manus to ship fast, and the security posture B2B buyers actually probe: architecture, policy, and audit—not buzzwords.',
    excerpt_zh:
      '分享以 Manus 加速迭代的實務，以及 B2B 買方真正在意的資安姿態：架構、政策與稽核——不是口號。',
    content_en: manusGovernanceContent_EN,
    content_zh: manusGovernanceContent_ZH,
    author: 'Cherry Shen',
    date: '2026-04-12',
    readTime: 10,
    category: 'AI Governance',
    tags: ['Manus', 'Security', 'B2B', 'Agents', 'Compliance'],
    featured: true,
    embeds: ['security_strip'],
  },
  {
    id: '004',
    slug: 'build-in-public-execution-log',
    title_en: 'Build in Public: From Customer Signal to Shipped Instrumentation',
    title_zh: '產品迭代透明誌：從需求訊號到可交付的實作',
    excerpt_en:
      'A transparent log of how problem discovery turns into ROI framing, demos, and governance choices—evidence of execution for investors and customers.',
    excerpt_zh:
      '公開記錄：需求如何變成 ROI 敘事、可演示原型與治理取捨——給客戶與投資人看的執行證據。',
    content_en: buildInPublicContent_EN,
    content_zh: buildInPublicContent_ZH,
    author: 'Cherry Shen',
    date: '2026-04-14',
    readTime: 8,
    category: 'Build in Public',
    tags: ['Transparency', 'Roadmap', 'Execution', 'Trust'],
    featured: true,
    embeds: ['build_timeline'],
  },
  {
    id: '001',
    slug: 'workplace-pua-tactics',
    title_en: 'Workplace PUA: The Silent Weapon You Need to Recognize',
    title_zh: '職場 PUA：你需要認識的沉默武器',
    excerpt_en: 'Pickup artist tactics have infiltrated the workplace. Learn how to identify, document, and defend against psychological manipulation at work.',
    excerpt_zh: '把妹藝術家的策略已經滲透到職場。學習如何識別、記錄和防禦職場中的心理操縱。',
    content_en: workplacePUAContent_EN,
    content_zh: workplacePUAContent_ZH,
    author: 'Cherry Shen',
    date: '2025-04-02',
    readTime: 8,
    category: 'Workplace Culture',
    tags: ['PUA', 'Manipulation', 'Gaslighting', 'Workplace Abuse', 'Evidence'],
    featured: false,
  },
];
