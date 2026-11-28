# DECISIONHUB — Group Decision Support System (GDSS) for Project Selection

[![Academic Course](https://img.shields.io/badge/Course-B.Tech%20MIS-indigo.svg)](#)
[![Methodology](https://img.shields.io/badge/MCDA-Weighted%20Sum%20Model%20(WSM)-emerald.svg)](#)
[![Stack](https://img.shields.io/badge/Stack-Next.js%2014%20|%20TypeScript%20|%20Tailwind%20CSS-blue.svg)](#)

A comprehensive, production-grade web application developed as an academic capstone for a **B.Tech Management Information Systems (MIS)** course. **DECISIONHUB** demonstrates how Group Decision Support Systems combine group participation, information management, quantitative Multi-Criteria Decision Analysis (MCDA), and decision intelligence tools to solve semi-structured organizational capital allocation dilemmas.

---

## 1. Executive Summary & Problem Formulation

In corporate governance, organizations are confronted with competing project proposals that exceed available capital expenditure (CAPEX) budgets. Traditional financial tools (e.g., Net Present Value or payback period alone) fail to capture qualitative strategic alignment, technological feasibility, and operational disruption. Conversely, subjective group meetings often devolve into cognitive bias or dominance by senior authority figures.

**DECISIONHUB** solves this by operationalizing:
1. **Herbert Simon's Classical Decision-Making Model** (Intelligence, Design, Choice, Implementation).
2. **Multi-Criteria Decision Analysis (MCDA)** via the **Weighted Sum Model (WSM)**.
3. **Consensus & Divergence Diagnostics** using standard deviation ($\sigma$) to flag contentious evaluations.
4. **Interactive Sensitivity Analysis** allowing executives to test ranking stability under criteria weight shifts.

---

## 2. Key Capabilities & Application Architecture

| Page & Route | Function & Academic Role |
| :--- | :--- |
| **Landing Page** (`/`) | Executive overview, core value pillars, process flow, and MIS foundational briefing. |
| **Executive Dashboard** (`/dashboard`) | High-level KPI strip, active decision session status, WSM rank summary, and criteria distribution. |
| **Decision Sessions** (`/sessions`) | 5-step session creation wizard, deadline tracking, and status lifecycle management (`draft` $\rightarrow$ `open` $\rightarrow$ `analysis` $\rightarrow$ `completed`). |
| **Project Alternatives** (`/projects`) | Catalog of proposed candidate projects with budgets, ROI %, duration, risk level, and strategic fit. |
| **Criteria & Weights** (`/criteria`) | Multi-criteria hierarchy, benefit vs. cost preference scales, and proportional normalization ($\sum w = 100\%$). |
| **Group Evaluation Workspace** (`/evaluation`) | Multi-stakeholder persona switcher, 1–10 preference scale scoring grid, and consensus tracking. |
| **Decision Analytics** (`/analytics`) | WSM horizontal bar chart, multi-criteria radar chart, project vs. criterion heatmap, and sensitivity curve. |
| **Formal Decision Report** (`/report`) | Board-ready project selection dossier, printable PDF export (`window.print()`), and CSV data exports. |
| **Decision History** (`/history`) | Chronological audit trail of criteria updates, evaluation submissions, and algorithm executions. |
| **MIS Theory & Viva Prep** (`/theory`) | Herbert Simon's 4 phases, 6 GDSS subsystems, WSM mathematical proof, GDSS vs. DSS vs. MIS matrix. |
| **Settings & Sample Data** (`/settings`) | Demonstration dataset restoration, local storage payload inspector, and reset utilities. |

---

## 3. Technology Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router, React 18, TypeScript)
- **Styling & UI**: [Tailwind CSS](https://tailwindcss.com/), Lucide React Iconography
- **Data Visualizations**: [Recharts](https://recharts.org/) (Bar, Pie, Radar, Line charts)
- **State & Persistence**: Reactive React Context + HTML5 `localStorage` (100% offline, zero paid API keys or cloud database dependencies)
- **Testing**: Built-in automated unit test suite (`tests/mcda.test.mjs`)

---

## 4. The MCDA Weighted Sum Model (WSM)

### Individual Scoring
Stakeholders evaluate candidate projects on a normalized **1 to 10 preference scale** where:
- `1` = Very Poor / Least Desirable
- `5` = Acceptable / Baseline Performance
- `10` = Outstanding / Maximum Strategic Value

### Group Score Aggregation (Arithmetic Mean)
For each project $P_i$ and criterion $C_j$, the group score is the arithmetic mean of all valid submitted ratings:
$$\text{GroupScore}(P_i, C_j) = \frac{1}{|K_{\text{valid}}|} \sum_{k \in K_{\text{valid}}} \text{Score}_k(P_i, C_j)$$
*Note: Missing evaluations are strictly excluded from the divisor and are never treated as zero.*

### Normalized Criteria Weight
$$w_{\text{norm}}(C_j) = \frac{\text{Weight}(C_j)}{\sum_{l=1}^n \text{Weight}(C_l)}$$

### Final Composite Project Score
$$\text{FinalScore}(P_i) = \sum_{j=1}^n \left[ w_{\text{norm}}(C_j) \times \text{GroupScore}(P_i, C_j) \right]$$

---

## 5. Demonstration Dataset: "IT Investment Portfolio Selection — 2026"

The application includes a fully calibrated, realistic sample dataset ready for live demonstrations:

### 5 Stakeholder Personas
1. **Arjun Sharma** — Project Manager (PMO)
2. **Priya Mehta** — Corporate Finance Manager
3. **Rahul Verma** — Technical Lead & Software Architect
4. **Sunita Rao** — Global Operations Manager
5. **Deepak Nair** — Business Analyst & Strategy Lead

### 5 Project Alternatives
- **PRJ-001**: Project Alpha — AI-Powered Customer Support (\$1.2M, 185% ROI)
- **PRJ-002**: Project Beta — Enterprise Resource Planning Modernization (\$2.5M, 120% ROI)
- **PRJ-003**: Project Gamma — Cybersecurity Infrastructure Upgrade (\$800k, 95% ROI)
- **PRJ-004**: Project Delta — Customer Analytics & BI Platform (\$950k, 210% ROI) **[Rank #1 Winner]**
- **PRJ-005**: Project Epsilon — Cloud Infrastructure Migration (\$1.8M, 140% ROI)

### 6 Normalized Decision Criteria
1. **Strategic Alignment** (25%)
2. **Expected ROI** (20%)
3. **Implementation Feasibility** (20%)
4. **Business Impact** (15%)
5. **Cost Efficiency** (10%)
6. **Risk Management** (10%)

---

## 6. How to Run the Application on Windows

### Prerequisites
- Node.js (v18.0.0 or higher recommended)
- Standard PowerShell or Command Prompt

### Step 1: Open the Project Directory
```powershell
cd "c:\Users\amalj\OneDrive\Desktop\MIS\gdss"
```

### Step 2: Install Dependencies (if not already installed)
```powershell
npm.cmd install
```

### Step 3: Run the Automated Unit Tests
```powershell
node tests/mcda.test.mjs
```

### Step 4: Start the Development Server
```powershell
npm.cmd run dev
```

### Step 5: Access the Platform
Open your browser and navigate to:
**[http://localhost:3000](http://localhost:3000)**

---

## 7. Classroom Demonstration Guide for MIS Viva

1. **Start on the Landing Page** (`/`): Explain the problem of capital budgeting and Simon's decision phases.
2. **Open the Dashboard** (`/dashboard`): Showcase the high-level KPI cards, WSM ranking bar chart, and active session status.
3. **Switch Evaluator Personas** (`/evaluation`): Use the top-bar dropdown to switch between **Priya Mehta (Finance)** and **Rahul Verma (Tech Lead)**. Demonstrate how Finance prioritizes ROI while Engineering prioritizes Feasibility.
4. **Adjust Criteria Weights** (`/criteria`): Modify the weight slider and use the "Normalize Weights" button.
5. **Test Sensitivity Analysis** (`/analytics`): Drag the weight of "Strategic Alignment" from 25% down to 0% and observe if the winning project changes.
6. **Download the Formal Dossier** (`/report`): Preview the executive report, export the CSV rankings, and click "Print / Save as PDF".
7. **Review MIS Foundations** (`/theory`): Refer to the worked numerical calculation and the GDSS vs. DSS vs. MIS comparative matrix during viva questioning.

---

## 8. Academic Integrity & Disclaimers

This system was designed exclusively for instructional coursework in **Management Information Systems**. All corporate entities, project proposals, and budgetary figures are illustrative simulations created for pedagogical demonstration.
