# DECISIONHUB — Comprehensive Student Viva & Project Defense Guide

> **Course**: Management Information Systems (B.Tech MIS)  
> **Topic**: Group Decision Support System (GDSS) for Project Selection  
> **Target Audience**: Students preparing for project defense, academic evaluation, and faculty viva.

---

## 1. What is this project in one simple sentence?

> **"DECISIONHUB is a web-based Group Decision Support System that helps cross-functional management teams (from Finance, Engineering, Operations, and PMO) collaboratively evaluate, rank, and select the best IT projects using a transparent, mathematically proven Weighted Sum Model."**

---

## 2. Why does a company need a GDSS instead of just using Excel or letting the CEO decide?

When organizations decide where to invest millions of dollars, three major failure modes happen without a GDSS:

1. **The "HiPPO" Problem (Highest Paid Person's Opinion)**:
   In a conference room, the most senior executive or the loudest voice often forces their favorite pet project through, even if it has severe technical or security risks.
2. **Single-Metric Tunnel Vision**:
   Finance managers only look at **ROI or payback period**. But a project with 200% ROI might fail because the engineering team doesn't have the skills, or it poses catastrophic regulatory non-compliance risks.
3. **Lack of Transparency & Auditability**:
   After a project fails two years later, no one remembers *why* it was selected or *who* supported it.

**How DECISIONHUB fixes this:**
- Every stakeholder gets an equal voice and evaluates projects against **multiple distinct criteria** (Strategic, Financial, Feasibility, Impact, Cost, Risk).
- The system automatically calculates group averages without letting missing data skew results.
- An audit trail logs every evaluation and rationale.
- Sensitivity analysis proves whether a decision was robust or sensitive to biased weighting.

---

## 3. Walkthrough of the Mathematical Algorithm (Viva Favorite)

The core algorithm is the **Weighted Sum Model (WSM)**, also known as a weighted scoring model. It works in **three crystal-clear steps**:

### Step 1: Group Score Aggregation (Arithmetic Mean)
When multiple stakeholders (e.g. 5 managers) rate a project on a criterion (like "Expected ROI"), we calculate the arithmetic mean of the submitted ratings:
$$\text{GroupScore}(P, C) = \frac{\sum \text{Submitted Ratings}}{\text{Number of Evaluators}}$$

> **Key Viva Detail**: If one stakeholder has not evaluated yet, we divide by 4, **never 5**. We never treat missing data as zero! Treating missing evaluations as zero would falsely penalize a project just because someone took leave.

### Step 2: Weight Normalization
All criteria weights must add up to 100% (or 1.0). If they don't, our system normalizes them:
$$w_{\text{norm}}(C) = \frac{\text{Weight}(C)}{\sum \text{Weights}}$$

In our default demo:
- Strategic Alignment = 25% (0.25)
- Expected ROI = 20% (0.20)
- Implementation Feasibility = 20% (0.20)
- Business Impact = 15% (0.15)
- Cost Efficiency = 10% (0.10)
- Risk Management = 10% (0.10)
- **Total = 100% (1.00)**

### Step 3: Weighted Composite Score
For any project $P$, multiply each criterion's normalized weight by the project's group score on that criterion, and add them up:
$$\text{FinalScore}(P) = \sum \left( w_{\text{norm}} \times \text{GroupScore} \right)$$

---

## 4. Worked Numerical Example (Memorize this for Viva!)

Let's trace **Project Delta (Customer Analytics & BI Platform)**:

| Criterion | Weight ($w$) | 5 Stakeholder Scores | Group Mean ($G$) | Weighted Contribution ($w \times G$) |
| :--- | :---: | :---: | :---: | :---: |
| **Strategic Alignment** | 0.25 | 9, 8, 9, 8, 9 | **8.60** | $0.25 \times 8.60 = \mathbf{2.150}$ |
| **Expected ROI** | 0.20 | 9, 10, 8, 9, 10 | **9.20** | $0.20 \times 9.20 = \mathbf{1.840}$ |
| **Implementation Feasibility** | 0.20 | 7, 7, 7, 7, 7 | **7.00** | $0.20 \times 7.00 = \mathbf{1.400}$ |
| **Business Impact** | 0.15 | 9, 9, 9, 9, 10 | **9.20** | $0.15 \times 9.20 = \mathbf{1.380}$ |
| **Cost Efficiency** | 0.10 | 7, 8, 7, 7, 8 | **7.40** | $0.10 \times 7.40 = \mathbf{0.740}$ |
| **Risk Management** | 0.10 | 7, 7, 6, 6, 7 | **6.60** | $0.10 \times 6.60 = \mathbf{0.660}$ |
| **TOTAL COMPOSITE SCORE** | **1.00** | — | — | $\mathbf{8.17} \text{ / } 10.00$ |

**Why did Project Delta win?**
It scored exceptionally high (9.20/10) on the two highest-weighted criteria: Expected ROI (20%) and Strategic Alignment (25%). Even though its feasibility was moderate (7.00), its total weighted sum was the highest across all 5 alternatives!

---

## 5. Herbert Simon's 4 Decision Phases & How DECISIONHUB Maps to Them

| Simon's Phase | Theoretical Meaning | DECISIONHUB Feature |
| :--- | :--- | :--- |
| **1. Intelligence** | Recognizing that a problem exists and data needs gathering. | **Decision Sessions Page**: Defining the capital envelope, deadline, and session objective. |
| **2. Design** | Generating alternative solutions and establishing criteria. | **Project Alternatives Page & Criteria Page**: Inputting candidate proposals and setting criteria weights. |
| **3. Choice** | Evaluating alternatives against criteria and selecting the winner. | **Group Evaluation Grid & Analytics**: Running WSM scoring, generating rankings, and running sensitivity tests. |
| **4. Implementation**| Putting the decision into action and securing buy-in. | **Reports Page & Decision History**: Exporting executive PDF/CSV dossiers and logging the audit trail. |

---

## 6. Meaning of Each Page in the System

1. **Executive Dashboard (`/dashboard`)**:
   Provides immediate situational awareness with 5 KPI summary cards, active session status, WSM ranking bar chart, and criteria donut chart.
2. **Decision Sessions (`/sessions`)**:
   Allows administrators to launch new decision sessions via a 5-step wizard and manage session statuses (`draft` $\rightarrow$ `open` $\rightarrow$ `analysis` $\rightarrow$ `completed`).
3. **Project Alternatives (`/projects`)**:
   Searchable, filterable database of proposed projects with quantitative metrics (Budget, ROI, Duration) and qualitative attributes (Risk, Feasibility, Strategic Fit).
4. **Criteria & Weights (`/criteria`)**:
   Configures the evaluation criteria, provides weight sliders, explains Benefit vs. Cost logic, and has a 1-click "Normalize Weights" button.
5. **Group Evaluation Workspace (`/evaluation`)**:
   The interactive scoring desk where different department heads (Finance, Engineering, PMO) enter their 1–10 scores with rationales. Includes a live cross-stakeholder comparison matrix.
6. **Analytics & MCDA (`/analytics`)**:
   Advanced decision intelligence tools: WSM ranking bars, a 3-way multi-criteria Radar chart, a project vs. criterion heatmap, and an interactive **Sensitivity Analysis Slider** that tests weight shifts.
7. **Decision Reports (`/report`)**:
   Generates a formal executive dossier with board signatures, justification, and allows 1-click **PDF printing** and **CSV exporting**.
8. **Decision History (`/history`)**:
   Chronological event timeline capturing every session creation, score submission, and algorithm calculation for accountability.
9. **MIS Theory (`/theory`)**:
   Complete digital textbook covering GDSS components, Simon's model, WSM proof, and viva interview questions.
10. **Settings & Sample Data (`/settings`)**:
    Allows resetting the entire app back to the verified demonstration dataset at any time.

---

## 7. How to Answer Tricky Viva Questions

### Q1: What is the difference between MIS, DSS, and GDSS?
> **Answer**:  
> - **MIS (Management Information System)** produces structured, routine summary reports (e.g., monthly sales reports, payroll) for operational managers.  
> - **DSS (Decision Support System)** assists an individual analyst in solving semi-structured ad-hoc problems through what-if modeling.  
> - **GDSS (Group Decision Support System)** is built specifically for **multiple decision-makers** working collaboratively on unstructured/semi-structured group problems, providing communication facilities, anonymity, consensus detection, and group aggregation models.

### Q2: What is the difference between a Benefit criterion and a Cost criterion?
> **Answer**:  
> - A **Benefit criterion** is one where *higher is better* (e.g. ROI, Revenue, Market Share).  
> - A **Cost criterion** is one where *lower is naturally better* (e.g. Budget expense, Security Risk).  
> - In our system, to maintain a consistent mathematical scale without double-inversion confusion, we enforce a **preference scale** where `10` is always *most desirable*. Thus, a score of 10 on "Cost Efficiency" means the project is extremely frugal, and 10 on "Risk Management" means the project has the lowest hazard level.

### Q3: What is Sensitivity Analysis and why is it important in management?
> **Answer**:  
> Sensitivity analysis tests the **stability** of the decision. Criteria weights are subjective estimates by executives. If changing the weight of "Strategic Alignment" from 25% to 20% flips the winning project, the decision is sensitive and fragile. If the winning project remains #1 across a wide range of weights, executives can commit capital with high confidence.

### Q4: How does your system detect disagreement among managers?
> **Answer**:  
> The system computes the **sample standard deviation ($\sigma$)** of ratings for every project on every criterion. When $\sigma > 2.0$, the cell is flagged as a **"Contentious Cell"** in red, alerting the meeting facilitator that Finance and Engineering have sharply conflicting perceptions that require discussion before finalizing capital allocation.
