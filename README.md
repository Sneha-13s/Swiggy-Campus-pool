# Swiggy Campus Pool

### Share the delivery, not the bill.

A product innovation case study and functional prototype developed for the **Swiggy Food for Thought Challenge**, exploring affordable and operationally sustainable campus food delivery.

![Product](https://img.shields.io/badge/Product-Management-FC8019)
![Research](https://img.shields.io/badge/Research-User%20Discovery-blue)
![Status](https://img.shields.io/badge/Status-Functional%20Prototype-green)
![Campus](https://img.shields.io/badge/Campus-IIIT%20Bhagalpur-orange)

---

## Project at a Glance

| Parameter | Details |
|---|---|
| Competition | Swiggy Food for Thought Challenge |
| Target Users | Price-sensitive college students |
| Anchor Campus | IIIT Bhagalpur |
| Primary Research | Exploratory interviews with 10 hostel students |
| Core Solution | Scheduled campus deliveries with independent ordering and payments |
| Illustrative Student Savings | ₹20–30 per order across two simulated scenarios |
| Illustrative Delivery Cost Reduction | 36.7% in the case study scenario |
| Deliverables | Product case study, Figma designs, functional prototype and business model |
| Current Status | Functional prototype; real-world pilot validation pending |

**Product Hypothesis:** Consolidating compatible campus orders can improve delivery affordability and fulfilment efficiency without requiring students to coordinate their food choices or payments.

---

## Project Links

| Resource | Explore |
|---|---|
| Live Prototype | [Launch Application](https://swiggy-six-beta.vercel.app/) |
| Demo Video | [Watch Walkthrough](https://drive.google.com/file/d/14YE08gOr7js-vyvhrtoiqiUx_gyV4Vbp/view?usp=drivesdk) |
| Case Study | [View Full Presentation](product-assets/presentation/Swiggy-Campus-Pool-Case-Study.pdf) |

### Prototype Overview

![Prototype Overview](product-assets/prototype/01-discover.png)

---

## 1. Problem Discovery & User Research

### One campus. Many small, costly orders.

College students face a delivery affordability and coordination gap when ordering food individually.

Exploratory primary research involved interviews with 10 hostel students at IIIT Bhagalpur.

### Research Findings

| Research Parameter | Reported Finding |
|---|---|
| Sample size | 10 hostel students |
| Typical order value | ₹200–250 |
| Reported ordering frequency | 4–5 times per week |
| Avoided orders due to delivery charges | 4–5 out of 10 respondents |
| Desired delivery savings | ₹30–40 |
| Acceptable additional waiting time | 10–20 minutes |
| Existing behaviour | Occasionally combining orders with 2–3 friends |
| Major concerns | Urgent orders and cancellations |

### Key User Pain Points

- Delivery charges discourage small-value orders.
- Demand is fragmented across students within the same campus.
- Traditional group ordering requires unnecessary coordination.
- Students cannot always find friends who want to order at the same time.

> Research limitation: These findings are exploratory and are not representative estimates for the entire campus or student market.

### Jobs to Be Done

When students want to order food on a limited budget, they need an affordable delivery option that allows them to choose and pay for their own meals without coordinating with other students.

### How Might We

**How might we make campus food delivery more affordable without compromising individual food choices, operational reliability or sustainable unit economics?**

---

## 2. Proposed Solution

Swiggy Campus Pool enables students to order and pay independently while sharing compatible campus delivery trips.

Unlike conventional group ordering, students do not need to share a cart, coordinate food preferences or split payments.

### Core Value Proposition

- Individual food choices and payments
- Scheduled campus delivery windows
- Potentially reduced delivery charges
- Consolidated delivery trips
- Separate sealed and labelled food bags
- Designated campus pickup points

### User Journey

**Discover → Pick a Slot → Join Pool → Individual Checkout → Track → Collect**

The proposed campus pickup location is KGH Main Gate, IIIT Bhagalpur.

### Campus Pool vs Traditional Group Ordering

| Parameter | Traditional Group Ordering | Campus Pool |
|---|---|---|
| Cart | Shared | Individual |
| Payment | Often coordinated | Independent |
| Food preferences | Require coordination | Independent choices |
| Delivery | Shared order | Consolidated compatible orders |
| Participation | Usually known group members | Eligible campus users |

---

## 3. Product Design — Figma

The conceptual mobile designs demonstrate the end-to-end student ordering experience.

| Browse | Schedule | Pay | Track |
|---|---|---|---|
| ![Browse](product-assets/figma/01-browse.png) | ![Schedule](product-assets/figma/02-schedule.png) | ![Pay](product-assets/figma/03-pay.png) | ![Track](product-assets/figma/04-tracking.png) |

### Operations Command Center

The conceptual operations dashboard explores compatible order matching, restaurant preparation coordination, delivery routing and trip economics.

![Figma Operations Dashboard](product-assets/figma/05-operations.png)

---

## 4. Functional Prototype

The deployed application, branded **Swiggy Campus Drop**, demonstrates a simplified implementation of the Campus Pool concept.

The application includes a student-facing ordering experience and an operations dashboard.

### Student Experience

| Join Campus Drop | Individual Checkout |
|---|---|
| ![Join Drop](product-assets/prototype/02-join-drop.png) | ![Checkout](product-assets/prototype/03-checkout.png) |

Students can:

- Discover available meals.
- Select a scheduled campus delivery slot.
- Review pool availability and estimated fees.
- Complete independent simulated payments.
- Track and collect their individual orders.

### Track & Collect

![Track and Collect](product-assets/prototype/04-track-collect.png)

The prototype demonstrates order progress, estimated arrival windows and a simulated QR/OTP-based pickup experience.

### Operations Dashboard

![Operations Dashboard](product-assets/prototype/05-operations.png)

The dashboard demonstrates active orders, confirmed drops, upcoming delivery slots and estimated fulfilment costs.

### Pooling Decision Logic

![Pooling Logic](product-assets/prototype/06-pooling.png)

The deployed MVP evaluates orders using:

- Same restaurant
- Compatible delivery slot
- Common campus pickup location
- Minimum order threshold
- Restaurant capacity
- Rider carrying capacity

Both confirmed and under-filled delivery pools are represented.

### Configurable Assumptions

<details>
<summary>View simulation parameters and operational assumptions</summary>

![Simulation Assumptions](product-assets/prototype/07-assumptions.png)

![Additional Assumptions](product-assets/prototype/07-assumptions2.png)

</details>

---

## 5. Stakeholder Value Proposition

The proposed model is designed to create value across the delivery ecosystem.

| Stakeholder | Proposed Value |
|---|---|
| Students | Lower delivery fees, individual meals and independent payments |
| Restaurants | Concentrated campus demand, predictable preparation windows and partner visibility |
| Swiggy | Higher delivery density, potential incremental orders, improved retention and asset utilization |
| Delivery Partners | Consolidated drop-offs, defined delivery windows and fair compensation for additional stops and waiting |

Restaurant participation is voluntary, with no mandatory food discounts.

### Business Value Drivers

- Increased delivery density
- Potentially lower fulfilment cost per order
- Incremental orders from price-sensitive students
- Improved repeat ordering and customer retention
- Better utilization of existing delivery infrastructure

---

## 6. Business Model & Unit Economics

The central business hypothesis is that consolidating compatible orders can improve delivery density, reduce fulfilment costs and unlock incremental demand.

### Case Study Simulation

Illustrative scenario involving three orders across two restaurants.

| Metric | Separate Deliveries | Pooled Delivery |
|---|---:|---:|
| Total student delivery fees | ₹117 | ₹57 |
| Total delivery cost | ₹180 | ₹114 |
| Delivery cost per order | ₹60 | ₹38 |
| Fees less delivery cost | −₹63 | −₹57 |

### Illustrative Outcomes

- ₹20 delivery fee savings per student.
- ₹66 total delivery cost avoided.
- ₹22 reduction in delivery cost per order.
- Approximately 36.7% reduction in delivery cost.
- ₹6 improvement per pool before other costs.

### Illustrative Contribution

The proposed ₹39 pool contribution assumes ₹96 in net non-delivery-fee margin.

```text
Student delivery fees        = ₹57
Net non-delivery-fee margin  = ₹96
Estimated delivery cost      = ₹114

Illustrative contribution
= ₹57 + ₹96 − ₹114
= ₹39 per pool
```

Delivery fees alone do not cover the estimated delivery costs.

Actual restaurant take rates, rider payouts, incentives and other variable costs require validation.

### Deployed Prototype Scenario

The deployed application uses a separate configurable simulation.

| Parameter | Demo Value |
|---|---:|
| Standalone delivery fee | ₹49 |
| Campus Drop delivery fee | ₹19 |
| Illustrative student savings | ₹30 |
| Default minimum pool size | 4 orders |

### Key Business Trade-off

Pooling reduces delivery cost through consolidation, but lower delivery fees also reduce delivery-fee revenue.

Financial viability depends on sufficient order density, incremental demand, restaurant-side margins and operational efficiency.

Under-filled pools may weaken the economics, making minimum order thresholds and demand forecasting important areas for validation.

> All financial figures are illustrative assumptions, not actual Swiggy pricing, measured savings or achieved business results.

---

## 7. Product Scope & MVP Decisions

The case study explores compatible multi-restaurant pooling, while the deployed MVP demonstrates a simpler single-restaurant-per-drop model.

| Parameter | Concept Proposal | Deployed MVP |
|---|---|---|
| Product name | Campus Pool | Campus Drop |
| Restaurant pooling | Compatible multiple restaurants | One restaurant per drop |
| Minimum pool size | 3 orders | 4 orders by default |
| Standalone delivery fee | ₹39 | ₹49 |
| Pooled delivery fee | ₹19 | ₹19 |
| Illustrative student savings | ₹20 | ₹30 |

The differences reflect separate illustrative scenarios and the simplified scope of the deployed MVP.

The single-restaurant approach reduces pickup coordination complexity and potential food freshness risks.

### MVP Prioritization Rationale

The deployed MVP prioritizes validating the core pooling hypothesis before introducing more complex optimization capabilities.

| Feature | Priority | Rationale |
|---|---|---|
| Scheduled delivery slots | Must Have | Enables demand consolidation |
| Independent checkout | Must Have | Eliminates group-ordering friction |
| Minimum pool threshold | Must Have | Supports delivery feasibility |
| Campus pickup point | Must Have | Simplifies last-mile delivery |
| Order tracking and pickup verification | Must Have | Supports reliable handoff |
| Operations dashboard | Should Have | Demonstrates operational feasibility |
| Demand forecasting | Future Scope | Requires historical demand data |
| Multi-restaurant pooling | Future Scope | Requires additional routing and freshness validation |

### Proposed Swiggy MCP Scope

Potential future integration opportunities include:

- Menu and restaurant discovery
- Delivery slot eligibility
- Order creation

The MCP scope is conceptual. Live Swiggy integration, real payments and live rider tracking are not implemented.

### Future Product Roadmap

| Phase | Focus |
|---|---|
| Phase 1 — Prototype | Demonstrate the core single-restaurant pooling experience |
| Phase 2 — Pilot | Validate student demand, restaurant participation and operational feasibility |
| Phase 3 — Optimization | Explore demand forecasting, intelligent slot recommendations and dynamic thresholds |
| Phase 4 — Expansion | Evaluate multi-restaurant pooling and additional campuses |

Expansion would depend on successful pilot validation.

---

## 8. Go-to-Market & Execution Plan

### Proposed Four-Week Pilot

| Timeline | Activities |
|---|---|
| Weeks 1–2 | Conduct additional research, test the prototype, secure campus approval and onboard 2–3 restaurant partners |
| Weeks 3–4 | Launch a limited pilot, monitor trips, collect feedback and evaluate financial viability |

### Initial Target Segment

Hostel students who frequently order food, are sensitive to delivery charges and are willing to accept scheduled delivery windows in exchange for potential savings.

### Proposed Acquisition Channels

- Campus student communities
- Hostel communication groups
- Participating restaurant visibility
- Campus awareness campaigns

### Proposed Pilot Budget

| Category | Allocation |
|---|---:|
| Capped student incentives | ₹10,000 |
| Operations | ₹8,000 |
| Testing | ₹5,000 |
| Contingency | ₹2,000 |
| **Total** | **₹25,000** |

The proposed budget excludes engineering salaries.

> This is a proposed future experiment budget. No ₹25,000 investment or live pilot execution is claimed.

---

## 9. Risks & Mitigation

| Risk | Proposed Mitigation |
|---|---|
| Insufficient order density | Offer regular delivery or the next available slot |
| Urgent orders | Preserve standalone delivery options |
| Order cancellations | Apply cutoffs, recheck pool eligibility and provide refund or fallback options |
| Restaurant preparation delays | Reroute or split trips and notify students |
| Food freshness | Target a holding-time limit of 8 minutes and exclude risky stops |
| Restaurant overload | Capacity-based delivery windows |
| Rider overload | Carrying capacity constraints and fair compensation |
| Unprofitable pools | Monitor contribution margin and fulfilment costs |

The proposed holding-time target requires operational validation. Prototype simulation parameters are configurable and do not represent validated operating standards.

Campus, restaurant partner and payment approvals are required before a real pilot.

---

## 10. Success Metrics

### Proposed North Star Metric

**Weekly Successfully Fulfilled Pooled Orders**

The number of individual student orders successfully delivered and collected through Campus Pool each week.

This metric captures both product adoption and successful delivery of the core customer value.

### Supporting Metrics Framework

| Category | Metrics |
|---|---|
| Adoption | Campus Pool adoption rate, pool formation and confirmation rate |
| Engagement | Ordering frequency, repeat ordering rate |
| Business | Incremental orders, contribution margin per order |
| Operational Efficiency | Fulfilment cost per order, orders per trip |
| Customer Experience | Student savings, customer satisfaction |
| Ecosystem Health | Restaurant participation, delivery partner earnings per hour |
| Guardrails | On-time delivery, cancellations, food freshness |

Growth in pooled orders should not come at the expense of customer experience, delivery reliability or financial sustainability.

### Proposed Pilot Success Gates

| Metric | Target |
|---|---|
| Minimum orders per pool | ≥3 for the concept scenario |
| On-time delivery rate | ≥90% |
| Additional student waiting time | ≤20 minutes |
| Food holding time | ≤8 minutes |
| Student savings to test | ₹30–40 with 4+ orders |
| Financial viability | Positive contribution before expansion |

These are proposed success criteria, not achieved results.

---

## 11. Technology & Local Setup

### Technology Stack

- React
- TypeScript
- Vite
- Figma
- Vercel

### Run Locally

Clone the repository:

```bash
git clone https://github.com/Sneha-13s/Swiggy-.git
cd Swiggy-
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the localhost URL displayed in the terminal.

---

## 12. Team & Contributions

### [Shreya Rai](https://github.com/shreyarai-15) — Product Strategy & Business Analysis

- Problem discovery and student research
- Product ideation and solution prioritization
- MVP definition and product requirements
- Stakeholder value proposition
- Business model and unit economics analysis
- Operational feasibility and risk assessment
- Go-to-market strategy and product success metrics
- Competition presentation and product documentation

### [Sneha](https://github.com/Sneha-13s) — Prototype Development

- Functional prototype development
- Student-facing application implementation
- Operations dashboard implementation
- Interactive pooling and simulation workflows
- Application deployment

### Collaborative Contributions

- Overall product concept
- User experience refinement
- Solution feasibility discussions
- Competition submission

This project combines product management, business analysis, experience design and technical execution.

---

## 13. Project Status & Disclaimer

This is an independent student competition project and is not an official Swiggy product or production integration.

- No real orders or payments are processed.
- Restaurant names, sample orders and participant counts in the application are synthetic.
- Prototype fees, costs and operational parameters are illustrative.
- Primary research findings are based on a small exploratory sample.
- The proposed pilot has not been executed.
- Business outcomes and pilot targets require real-world validation.

---

**Swiggy Campus Pool — Your meal. Your choice. One shared delivery.**