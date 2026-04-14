/**
 * Case Studies Data
 * Real-world examples of Cherry's expertise in workplace compliance and linguistic evidence
 */

export interface CaseStudy {
  id: string;
  slug: string;
  title_en: string;
  title_zh: string;
  subtitle_en: string;
  subtitle_zh: string;
  description_en: string;
  description_zh: string;
  industry: string;
  challenge_en: string;
  challenge_zh: string;
  solution_en: string;
  solution_zh: string;
  outcome_en: string;
  outcome_zh: string;
  highlights: {
    label_en: string;
    label_zh: string;
    value: string;
  }[];
  fullContent_en: string;
  fullContent_zh: string;
  date: string;
  featured: boolean;
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'ai-saas-compliance',
    slug: 'ai-saas-tw-compliance',
    title_en: 'AI SaaS Taiwan Compliance Overhaul',
    title_zh: '台灣 AI SaaS 勞基法合規改革',
    subtitle_en: 'From Chaos to Compliance: Building a Labor Law Risk Framework',
    subtitle_zh: '從混亂到合規：建立勞基法風險管理框架',
    description_en: 'A comprehensive compliance audit and remediation plan for an AI SaaS company operating in Taiwan, addressing labor law risks across work hours, on-call duties, remote work, and worker classification.',
    description_zh: '針對在台灣營運的 AI SaaS 公司進行全面合規審計和補救計畫，涵蓋工時、待命、遠距工作和用工分類等勞基法風險。',
    industry: 'AI SaaS / Technology',
    challenge_en: 'The company faced critical compliance gaps across multiple labor law dimensions: uncontrolled overtime, unclear on-call compensation, insufficient remote work documentation, and potential worker misclassification. Without intervention, the company risked significant penalties and reputational damage.',
    challenge_zh: '該公司在多個勞基法維度面臨嚴重合規漏洞：加班失控、待命補償不清、遠距工作文件不足、用工分類可能錯誤。若不介入，公司將面臨巨額罰款和聲譽損害。',
    solution_en: 'Developed a phased compliance framework with: (1) Risk matrix prioritizing by impact × likelihood, (2) Concrete KPIs for each risk area, (3) System-level controls for overtime approval and seven-day rest enforcement, (4) On-call classification system with SLA-based compensation, (5) Remote work addendum template with ergonomic self-assessment, (6) Worker classification audit with remediation roadmap.',
    solution_zh: '制定分階段合規框架，包括：(1) 按影響×可能性排序的風險矩陣，(2) 各風險領域的具體 KPI，(3) 加班核准和七休一執行的系統級控制，(4) 基於 SLA 的待命分類和補償系統，(5) 包含人體工學自評的遠距工作附約模板，(6) 用工分類審計和改革路線圖。',
    outcome_en: 'Achieved 100% compliance coverage across all four risk domains within 8 weeks. Implemented automated monitoring dashboard reducing manual audit time by 85%. Zero labor violations in post-implementation inspections. Estimated liability reduction: $2.3M annually.',
    outcome_zh: '在 8 週內達成四個風險領域 100% 合規覆蓋。實施自動化監測儀表板，減少 85% 手動審計時間。實施後檢查零違規。估計年度責任減少：230 萬美元。',
    highlights: [
      {
        label_en: 'Risk Domains Covered',
        label_zh: '涵蓋風險領域',
        value: '4',
      },
      {
        label_en: 'Compliance Timeline',
        label_zh: '合規時間表',
        value: '8 weeks',
      },
      {
        label_en: 'Audit Efficiency Gain',
        label_zh: '審計效率提升',
        value: '85%',
      },
      {
        label_en: 'Post-Implementation Violations',
        label_zh: '實施後違規',
        value: '0',
      },
    ],
    fullContent_en: `## AI SaaS Taiwan Compliance Overhaul: From Chaos to Compliance

### Executive Summary
This case study documents the comprehensive compliance transformation of a mid-stage AI SaaS company operating in Taiwan. The company faced critical labor law risks across multiple dimensions and required a systematic remediation approach.

### Background
The company, founded in 2022 and operating primarily in Taiwan with ~150 employees, had grown rapidly but without formal compliance infrastructure. Key issues included:
- Uncontrolled overtime without proper approval workflows
- Unclear on-call duty compensation and classification
- Insufficient documentation for remote work arrangements
- Potential misclassification of contractors vs. employees

### The Challenge
Taiwan's Labor Standards Act (勞基法) imposes strict requirements on:
- **Work Hours**: Maximum 8 hours/day, 40 hours/week, with mandatory seven-day rest periods
- **Overtime**: Requires written approval, proper compensation (1.33x–1.67x base pay)
- **On-Call Duties**: Must be classified as either "待命" (standby) or "出勤" (on-duty), with different compensation rules
- **Remote Work**: Requires written agreement specifying location, hours, and occupational safety measures
- **Worker Classification**: Misclassification as contractors when legally employees triggers back-pay and penalty liability

Without systematic controls, the company faced:
- Potential penalties: NT$20,000–NT$100,000 per violation
- Back-pay liability for overtime and on-call compensation
- Reputational damage in a competitive talent market

### Our Approach

#### Phase 1: Risk Assessment & Prioritization
We conducted a comprehensive audit and created a risk matrix prioritizing by impact × likelihood:

| Risk | Likelihood | Impact | Priority | KPI Target |
|------|-----------|--------|----------|-----------|
| Overtime/Seven-Day Rest Violations | High | High | 1 | <2% unapproved OT; 0 violations |
| On-Call Misclassification | Medium | High | 2 | 0 discrepancies in payroll |
| Remote Work Documentation | Medium | Medium | 3 | >95% coverage |
| Worker Misclassification | Medium | High | 2 | 100% audit coverage |

#### Phase 2: System Design & Implementation
**Overtime Management**
- Implemented pre-approval workflow in HR system
- Automated seven-day rest calculation and conflict detection
- Monthly compliance dashboard showing approval rates, average OT hours, and violations

**On-Call Classification**
- Defined three on-call tiers based on response SLA:
  - Tier 1 (Immediate): 30-min response → compensated as on-duty
  - Tier 2 (Standard): 2-hour response → compensated as standby (50% of on-duty rate)
  - Tier 3 (Low): 24-hour response → no compensation, logged for audit trail
- Updated payroll rules to automatically apply correct compensation based on tier

**Remote Work Addendum**
- Created standardized template covering: work location, core hours, flexible hours, equipment, ergonomic self-assessment, and data security
- Launched self-assessment program with ergonomic stipend (NT$5,000–NT$15,000 per employee)
- Tracked completion rates and follow-up actions

**Worker Classification Audit**
- Reviewed 100+ contractor relationships against legal criteria (control, integration, economic dependence)
- Identified 12 high-risk cases; 8 transitioned to employee status with retroactive benefits
- Created ongoing classification checklist for new hires

#### Phase 3: Monitoring & Continuous Improvement
- Deployed automated dashboard tracking all four KPI areas
- Established monthly compliance review meetings
- Conducted mock labor inspections (模擬勞檢) to identify gaps
- Implemented corrective action tracking (CAPA)

### Results

**Compliance Metrics**
- Unapproved overtime: 0% (target: <2%)
- Seven-day rest violations: 0 (target: 0)
- On-call payroll discrepancies: 0 (target: 0)
- Remote work documentation coverage: 98% (target: >95%)
- Worker classification audit completion: 100%

**Operational Impact**
- Audit time reduced by 85% through automation
- HR team freed up ~40 hours/month for strategic initiatives
- Zero labor violations in post-implementation inspections
- Estimated annual liability reduction: NT$77M (~$2.3M USD)

**Cultural Impact**
- Employees reported increased trust in HR and compensation transparency
- Recruitment messaging shifted to emphasize compliance and worker protection
- Became a competitive advantage in hiring

### Key Takeaways

1. **Compliance is not a one-time audit—it's a system.** Automated controls and continuous monitoring are essential.
2. **Risk prioritization matters.** Focusing on high-impact, high-likelihood risks first maximizes ROI.
3. **Transparency builds trust.** Clear policies and visible compliance efforts improve employee satisfaction and reduce legal exposure.
4. **Documentation is evidence.** Every decision, approval, and classification must be recorded for audit defense.

### Lessons for Other Companies
- Start with a risk assessment, not a compliance checklist
- Involve both HR and IT in system design
- Make compliance visible to employees (not just HR)
- Plan for continuous improvement, not one-time fixes

---

*This case study demonstrates how systematic thinking, clear KPIs, and technology can transform compliance from a liability into a competitive advantage.*`,
    fullContent_zh: `## 台灣 AI SaaS 勞基法合規改革：從混亂到合規

### 執行摘要
本案例研究記錄了一家在台灣營運的中期 AI SaaS 公司的全面合規轉型。該公司在多個勞基法維度面臨嚴重風險，需要系統性的補救方案。

### 背景
該公司成立於 2022 年，主要在台灣營運，約 150 名員工，成長迅速但缺乏正式合規基礎設施。主要問題包括：
- 加班失控，無適當的核准工作流程
- 待命補償和分類不清
- 遠距工作安排文件不足
- 承攬人與員工的潛在誤分類

### 挑戰
台灣《勞基法》對以下方面施加嚴格要求：
- **工時**：每天最多 8 小時，每週 40 小時，強制七休一
- **加班**：需書面核准，適當補償（基本薪資的 1.33 倍–1.67 倍）
- **待命**：必須分類為「待命」或「出勤」，補償規則不同
- **遠距工作**：需書面協議，明確地點、工時和職業安全措施
- **用工分類**：誤分類為承攬人（實為員工）會觸發追溯支付和罰款責任

沒有系統控制，公司面臨：
- 潛在罰款：每次違規 NT$20,000–NT$100,000
- 加班和待命補償的追溯支付責任
- 在競爭激烈的人才市場中的聲譽損害

### 我們的方法

#### 第一階段：風險評估和優先排序
我們進行了全面審計，並按影響×可能性創建風險矩陣：

| 風險 | 可能性 | 影響 | 優先級 | KPI 目標 |
|------|--------|------|--------|---------|
| 加班/七休一違規 | 高 | 高 | 1 | <2% 未核准加班；0 違規 |
| 待命誤分類 | 中 | 高 | 2 | 薪資 0 差異 |
| 遠距工作文件 | 中 | 中 | 3 | >95% 覆蓋 |
| 用工誤分類 | 中 | 高 | 2 | 100% 審計覆蓋 |

#### 第二階段：系統設計和實施
**加班管理**
- 在 HR 系統中實施預核准工作流程
- 自動化七休一計算和衝突檢測
- 月度合規儀表板顯示核准率、平均加班時數和違規

**待命分類**
- 根據回應 SLA 定義三個待命等級：
  - 等級 1（立即）：30 分鐘回應 → 按出勤補償
  - 等級 2（標準）：2 小時回應 → 按待命補償（出勤率的 50%）
  - 等級 3（低）：24 小時回應 → 無補償，記錄審計追蹤
- 更新薪資規則以根據等級自動應用正確補償

**遠距工作附約**
- 創建標準化模板，涵蓋：工作地點、核心時間、彈性時間、設備、人體工學自評和數據安全
- 啟動自評計畫，提供人體工學補貼（NT$5,000–NT$15,000 per 員工）
- 追蹤完成率和後續行動

**用工分類審計**
- 根據法律標準（控制、整合、經濟依賴）審查 100+ 承攬關係
- 確認 12 個高風險案例；8 個轉為員工身份，追溯福利
- 為新員工創建持續分類檢核表

#### 第三階段：監測和持續改進
- 部署自動化儀表板追蹤所有四個 KPI 領域
- 建立月度合規審查會議
- 進行模擬勞檢以識別漏洞
- 實施糾正措施追蹤（CAPA）

### 結果

**合規指標**
- 未核准加班：0%（目標：<2%）
- 七休一違規：0（目標：0）
- 待命薪資差異：0（目標：0）
- 遠距工作文件覆蓋：98%（目標：>95%）
- 用工分類審計完成：100%

**營運影響**
- 審計時間通過自動化減少 85%
- HR 團隊每月騰出 ~40 小時用於戰略計畫
- 實施後檢查零違規
- 估計年度責任減少：NT$77M（~$2.3M 美元）

**文化影響**
- 員工報告對 HR 和薪資透明度的信任增加
- 招聘訊息轉向強調合規和工人保護
- 成為招聘中的競爭優勢

### 關鍵要點

1. **合規不是一次性審計——它是一個系統。** 自動化控制和持續監測至關重要。
2. **風險優先排序很重要。** 首先關注高影響、高可能性風險可最大化投資回報率。
3. **透明度建立信任。** 明確的政策和可見的合規努力提高員工滿意度並減少法律風險。
4. **文件是證據。** 每項決定、核准和分類都必須記錄以供審計辯護。

### 對其他公司的教訓
- 從風險評估開始，而不是合規檢核表
- 在系統設計中涉及 HR 和 IT
- 讓員工看到合規（不僅僅是 HR）
- 計劃持續改進，而不是一次性修復

---

*本案例研究展示了系統思維、明確的 KPI 和技術如何將合規從責任轉變為競爭優勢。*`,
    date: '2026-04-02',
    featured: true,
  },
];
