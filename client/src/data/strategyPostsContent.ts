/** Long-form strategy articles (problem-led, B2B, governance, build in public) */

export const b2bBottleneckContent_EN = `## The Hidden Tax: Where 40% of B2B Ops Time Actually Goes

Most enterprise software roadmaps still describe **what the product does**. Investors and procurement teams, however, buy **outcomes**: risk removed, hours returned, revenue recognized faster. The gap between those two narratives is where deals stall.

Across traditional B2B workflows—especially in quote-to-cash, vendor onboarding, and compliance packet assembly—teams routinely lose a large share of capacity to **coordination friction**: chasing attachments, reconciling versions, re-keying data between email, spreadsheets, and legacy CRM, and waiting on human checkpoints that exist because nobody trusts a single source of truth.

Industry benchmarks on administrative load vary by sector, but aggregated studies of knowledge work repeatedly show that **non-value-added coordination** can consume on the order of **one-third to one-half** of operational time in complex B2B environments. For this essay, we anchor on **40%** as a conservative planning scenario for "swivel-chair" work inside the order cycle—not because the number is magical, but because it forces honest accounting.

### Which Link in the Chain Hurts Most?

The expensive link is rarely the algorithm. It is the **handoff**:

1. **Intent arrives in unstructured form** (email, chat, PDF, WeChat export).
2. **Someone must normalize it** into fields your ERP or CPQ understands.
3. **Approvals are serial** by default, because risk owners do not share context.
4. **Exceptions spike** near month-end, when the least replaceable staff are pulled in as human routers.

That is not laziness; it is a systems problem. The workflow was designed for traceability in 2008, not throughput in 2026.

### From Half a Day to Five Minutes: What Changes with AI

When an AI layer is constrained to **typed tasks with clear inputs**—classification, extraction, summarization, routing, draft generation under policy—the time cost collapses from "half a day of human relay" to **minutes of machine work plus a short human confirm**.

A practical pattern we use in fast iteration cycles:

| Stage | Traditional | Agent-assisted |
|-------|-------------|------------------|
| Triage | Human reads thread | Model classifies intent, urgency, missing fields |
| Enrichment | Copy-paste across 3 systems | Tool calls into CRM / ticket API |
| Approval | Slack ping roulette | Routed bundle with citations |
| Audit | Screenshots in folders | Hash-stamped artifact trail |

The goal is not unsupervised autonomy. It is **supervised acceleration**: humans approve what is high-impact; machines prepare everything up to that decision boundary.

### What This Means for Your Narrative

If you are building in public or pitching enterprise buyers, lead with the **throughput story**: "We removed X hours per week from the bottleneck step, measured as Y, with Z human minutes retained for judgment." That is an investable claim. Feature lists are not.

The interactive tools on this site are intentionally simple: they turn your assumptions into **rough annual impact** so you can stress-test the story before you bet the roadmap on it.`;

export const b2bBottleneckContent_ZH = `## 隱形成本：傳統 B2B 營運時間究竟耗在哪裡

多數企業軟體路線圖仍在描述**產品做了什麼**。但投資人與採購真正買的是**結果**：風險被移除了、工時被還給團隊、營收更快認列。兩種敘事之間的落差，就是交易卡關之處。

在傳統 B2B 流程中——尤其是報價到收款（quote-to-cash）、供應商導入、合規文件拼裝——團隊常把大量產能耗在**協調摩擦**：追附件、對版本、在郵件／試算表／舊世代 CRM 之間重複鍵入，以及等待人工作業檢查點，只因沒有人信任單一真相來源。

行政負擔的比例因產業而異，但綜合知識工作的研究一再顯示，在複雜 B2B 環境中，**不創造價值的協調工作**可能吃掉大約**三分之一到二分之一**的營運時間。本文以 **40%** 作為訂單循環內「旋轉椅式作業」的保守規劃情境——不是因為這數字有魔法，而是它逼我們誠實面對帳本。

### 鏈條上最痛的是哪一環？

昂貴的通常不是演算法，而是**交接**：

1. **意圖以非結構形式進來**（郵件、聊天、PDF、通訊軟體匯出）。
2. **必須有人先正規化**，才能進你的 ERP 或 CPQ 懂的欄位。
3. **核准預設是串行**，因為風險負責人不共享脈絡。
4. **例外在月底爆量**，此時最難替代的人被拉去當人肉路由器。

這不是怠惰，而是系統設計問題。流程為 2008 年的可追溯性而寫，不是為 2026 的吞吐量。

### 從半天到五分鐘：AI 改變了什麼

當 AI 被限制在**輸入清楚的分類任務**——分類、抽取、摘要、路由、在政策下的草稿生成——時間成本就從「半天的真人接力」收斂到「幾分鐘的機器運算 + 短暫的人類確認」。

我們在快速迭代中常用的務實模式：

| 階段 | 傳統 | Agent 輔助 |
|------|------|------------|
| 分類 | 人讀完整串 | 模型分類意圖、急迫性、缺漏欄位 |
| 補齊 | 在三套系統複製貼上 | 對 CRM／工單 API 的工具呼叫 |
| 核准 | Slack 輪盤 | 附引用來源的打包路由 |
| 稽核 | 資料夾截圖 | 雜湊存證軌跡 |

目標不是無監督的自主性，而是**有監督的加速**：人類只批准高影響決策；機器把決策邊界之前的事都備妥。

### 對你的敘事代表什麼

若你正在 build in public 或對企業買方提案，請用**吞吐量故事**開場：「我們從瓶頸步驟每週移除了 X 小時，量測方式為 Y，並保留 Z 分鐘給判斷。」這才是可投資的主張。功能清單不是。

本站內建的互動工具刻意保持簡單：把你的假設轉成**粗略年度影響**，讓你在押上路線圖之前先壓力測試這套說法。`;

export const manusGovernanceContent_EN = `## Vibe Coding with Guardrails: How I Ship Fast Without Betting the Company on Vibes

"Vibe coding" captures something real: when the loop from idea to running UI is short, product intuition compounds. The failure mode is also real: **velocity without governance** becomes indistinguishable from leaking data.

As a founder building AI-native workflows, I use **Manus** to collapse time-to-prototype. The discipline is not the tool; it is the envelope around it.

### The Non-Negotiables

1. **Data classification first.** Before any agent can call a tool, we decide what tier the payload is: public, internal, customer-confidential, regulated. That tier determines storage, logging, and whether a model is allowed to see it at all.
2. **Least-privilege tool access.** Agents do not get "the API." They get scoped capabilities: create draft, not send; retrieve redacted summary, not full thread.
3. **Human gates on irreversible actions.** Anything that touches billing, legal exposure, or external messaging stops at a human unless you have explicitly modeled an exception—and exceptions are rare.
4. **Auditability by design.** If you cannot explain why the agent did a thing, you do not ship it to B2B. Period.

### The Enterprise Fear: "Will Your Agent Exfiltrate Our Secrets?"

This is the objection that actually moves security reviews. The honest answer has three parts:

- **Architecture:** sensitive corpora stay in customer-controlled or dedicated trust boundaries; the agent operates on **derived artifacts** (summaries, structured fields), not raw dumps.
- **Policy:** retrieval is filtered; prompts are scanned for injection patterns; outputs are checked for PII leakage against allowlists.
- **Operations:** keys rotate, access logs exist, and incident response is written down—even if the company is small.

Manus helps with speed; **your threat model** is what keeps you eligible for enterprise procurement.

### What I Tell Teams Evaluating Agents

Efficiency and secrecy are not traded off if you refuse the false choice. You get both by **narrowing autonomy**: smaller scope, clearer tools, stronger telemetry. That is how AI stops being a demo and becomes infrastructure.`;

export const manusGovernanceContent_ZH = `## 有護欄的 Vibe Coding：如何快，但不把公司押在「感覺對」上

「Vibe coding」說中了一件事：從想法到可跑 UI 的迴路愈短，產品直覺就愈複利。失敗模式也同樣真實：**沒有治理的速度**，與外洩資料幾乎無法區分。

作為打造 AI 原生流程的創辦人，我用 **Manus** 把原型時間壓到最短。重點不在工具本身，而在它外層的封裝。

### 不可妥協的事

1. **先做資料分級。**在任何 agent 能呼叫工具之前，先決定載荷屬於：公開、內部、客戶機密、或受規範資料。分級決定儲存、日誌、以及模型是否被允許讀取。
2. **工具權限最小化。**Agent 拿到的不是「整包 API」，而是範圍化能力：建立草稿，而非送出；取得去識別摘要，而非完整串文。
3. **不可逆行為要有人類關卡。**任何涉及帳務、法律風險或對外訊息的動作，預設停在真人——除非你明確建模例外，而例外應該很少。
4. **可稽核是設計前提。**若你無法解釋 agent 為何如此行動，就不要對 B2B 出貨。沒有藉口。

### 企業真正的恐懼：「你的 Agent 會不會帶走我們的機密？」

這才是資安審查會動起来的反對理由。誠實的回答有三層：

- **架構：**敏感語料留在客戶可控或專用信任邊界內；agent 操作的是**衍生產物**（摘要、結構化欄位），而非原始匯出。
- **政策：**檢索被過濾；提示詞經注入樣式掃描；輸出以允許清單比對 PII 外洩。
- **營運：**金鑰輪替、存取日誌、事件應變寫成文件——即便公司還很小。

Manus 負責速度；**威脅模型**才決定你是否配得上企業採購。

### 我對評估 Agent 的團隊說什麼

效率與保密並非零和，只要你拒絕假選擇。把自主範圍**縮小**、工具**更清楚**、可觀測性**更強**，AI 才會從 demo 變成基礎建設。`;

export const buildInPublicContent_EN = `## Build in Public: From Signal to Shipped Artifact

Transparency is not a personality trait; it is a **proof of execution**. Investors do not only want vision—they want evidence that you can turn ambiguity into a repeatable system.

This log is a template for how I work: problem → constraint → experiment → measurement → decision.

### Iteration 01 — Signal

**Observed pain:** teams drowning in unstructured inbound requests; leadership sees "we need AI" but cannot specify the bottleneck in hours.

**Hypothesis:** if we quantify the swivel-chair tax, buyers will engage differently than when we show feature bullets.

**Outcome:** shipped a lightweight ROI framing and a demo that turns a pasted email into structured intake—not because the model is exotic, but because the UX proves the handoff is real.

### Iteration 02 — Constraint

**Constraint:** enterprise will not accept black-box autonomy.

**Response:** split the agent into **retrieve → draft → approve** with explicit artifacts at each step. If a step cannot be audited, it is not a step; it is a liability.

### Iteration 03 — Narrative

**Shift:** from "I built X" to "we removed Y hours at step Z with W residual risk."

That sentence is boring. It is also what due diligence sounds like when it is going well.

### What Comes Next

More public instrumentation: clearer security posture pages, integration docs that read like a product, and case studies anchored in measurable throughput—not vibes.

If you are an investor, ask for the roadmap deck. If you are a customer, bring your messiest workflow—we will map it without asking you to trust magic.`;

export const buildInPublicContent_ZH = `## Build in Public：從訊號到可交付物

透明不是人設，而是**執行力的證明**。投資人要的不只是願景——還要把曖昧變成可重複系統的證據。

這份紀錄示範我的工作方式：問題 → 限制 → 實驗 → 量測 → 決策。

### 迭代 01 — 訊號

**觀察到的痛點：**團隊被非結構化的進線請求淹沒；主管聽到「我們需要 AI」，卻無法用「小時」描述瓶頸。

**假設：**若我們能把旋轉椅稅量化，買方的參與方式會與「秀功能清單」不同。

**結果：**上線輕量 ROI 框架，以及把貼上的郵件轉成結構化進線的 demo——不是因為模型多稀有，而是 UX 證明**交接真的發生**。

### 迭代 02 — 限制

**限制：**企業不接受黑箱自主。

**回應：**把 agent 拆成 **取得 → 草稿 → 核准**，每一步都有可檢視產物。若無法稽核，就不算一步；那是負債。

### 迭代 03 — 敘事

**轉向：**從「我做了 X」改成「我們在步驟 Z 移除了 Y 小時，殘餘風險為 W」。

這句話很無聊。盡職調查順利時，聽起來就像這樣。

### 接下來

更多公開的儀表化：更清楚的安全姿態頁面、讀起來像產品的整合文件、以及以可量測吞吐量為錨的案例——而不是感覺。

若您是投資人，索取路線圖簡報。若您是客戶，帶上最雜亂的流程——我們會把它畫出來，而不要求你相信魔法。`;
