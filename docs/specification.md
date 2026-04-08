# AI-Powered Personal Travel Guide — Product Specification

**Product:** AI-Powered Personal Travel Guide
**Client:** Travel + Leisure Co. / Wyndham Destinations
**Audience:** Club Wyndham Owners
**Classification:** CONFIDENTIAL
**Date:** April 2026

---

## 1. Executive Summary

An AI-powered concierge widget embedded in the Club Wyndham owner portal and available as a lightweight browser extension. Functions as a vacation concierge with full visibility into each owner's points balance, rollover status, VIP tier, booking history, and household travel preferences. Delivers proactive, personalized trip recommendations via a floating widget owners can open on demand.

### Target Metrics

| Metric | Target |
|---|---|
| Owner engagement (login-to-booking rate) | +20–35% |
| Point utilization (annual points used) | +15–25% |
| CS call deflection (concierge call volume) | −20–30% |
| Upgrade conversions (AI-assisted upsell rate) | +10–18% |

---

## 2. Problem Statement

### Owner Pain Points

- **Points confusion** — Owners are unsure how many points they have, what is rolling over, what is expiring, and how far their balance will stretch on a given trip.
- **Decision paralysis** — With 200+ Club Wyndham resorts, WorldMark properties, RCI exchange, PlusPartners, and cruise options, owners don't know where to start.
- **Timing friction** — Many owners miss the optimal 13-month or 10-month booking windows because they are not reminded or guided proactively.
- **VIP benefit underuse** — Even high-tier owners (Gold: 500K+ pts, Platinum: 1M+ pts) frequently underutilize discount windows during the express reservation period.
- **Unused points loss** — Points expire December 31 of each Use Year. Without proactive alerts and booking suggestions, owners lose points they have already paid maintenance fees to retain.
- **Over-reliance on VPC** — A significant volume of inbound Vacation Planning Center calls are basic questions an intelligent system could answer instantly.

### Business Cost

Unused points and disengaged owners create a compounding problem. An owner who doesn't vacation doesn't feel the value of their ownership — making them more likely to default on maintenance fees, seek exit programs, or become vocal detractors. Owner satisfaction and booking frequency are directly correlated with long-term revenue retention.

---

## 3. Product Description

### Overview

The Personal Travel Guide is an AI-powered concierge widget that lives inside the Club Wyndham owner portal, accessible as a floating icon in the bottom corner of any page. It also ships as an optional browser extension. When opened, the widget greets the owner by name and surfaces personalized, data-driven vacation suggestions. It is not a search tool — it is a travel advisor that comes to the owner.

### Data the AI Reads Per Session

**Ownership Data**
- Annual points allocation and Use Year
- Current available points balance
- Deposited / rolled-over points and expiry dates
- VIP tier (Standard, Gold, Platinum, Presidential)
- Home resort and Club Wyndham program type
- Reservation transactions remaining

**Behavioral & Preference Data**
- Historical booking patterns and destinations
- Family size and typical group composition
- Preferred seasons and lead time to booking
- Wishlist items and saved resorts
- Maintenance fee payment status
- Wyndham Rewards linkage and balance

### Delivery Surface

**Portal Widget (Phase 1)**
- Persistent floating icon (branded "Your Travel Guide") visible on every page of ClubWyndham.com
- One click opens a chat-and-card interface panel
- No installation required — available day one to all logged-in owners

**Browser Extension (Phase 2)**
- Available for Chrome and Safari
- Allows owners to summon their guide while browsing travel sites, checking weather, or researching destinations
- Pulls live data from the owner's account API in real time

---

## 4. Key Benefits

### Revenue Impact

- **Upgrade conversions** — When a suggested trip requires more points than the owner holds, the AI presents a "See how additional points expand your options" card — a non-pressured upsell anchored in the owner's specific travel goal.
- **Reduced points waste** — Owners who use more of their points each year feel higher ownership satisfaction, directly correlating to maintenance fee renewal rates and reduced exit requests.
- **Ancillary revenue** — AI recommends flights, car rentals, cruise packages, and attraction tickets through PlusPartners, driving ancillary bookings on every trip.

### Operational Efficiency

- **CS call deflection** — AI handles basic planning questions instantly, 24/7, with accuracy — reducing inbound VPC call volume.
- **Proactive expiry management** — Automated alerts when points are approaching expiry, paired with ready-to-book suggestions, eliminate the surge of frustrated owner calls in Q4.

### Owner Satisfaction

- Owners who feel guided and valued are more likely to recommend the brand, attend owner update events, and maintain memberships long term.
- Positions Club Wyndham ahead of competitors still relying on static FAQs and call center dependency.

### Business Goal Mapping

| Business Goal | How the AI Guide Addresses It |
|---|---|
| Increase owner engagement | Proactive personalized recommendations pull owners back to portal |
| Reduce unused points | Expiry alerts + ready-to-book trip cards reduce inaction |
| Improve owner satisfaction (OSAT) | Friction-free planning increases vacation frequency and perceived value |
| Increase upgrade conversions | AI surfaces upgrade moments organically within travel planning context |
| Reduce CS / VPC call volume | AI handles planning questions instantly, 24/7, without hold times |

---

## 5. Example Owner Experience

### Owner Profile: The Martinez Family

- **Owners:** Sandra and Miguel Martinez
- **Tier:** Gold VIP
- **Annual Points:** 520,000
- **Current Status:** 520,000 available points + 40,000 deposited points expiring in June
- **Travel Pattern:** Summer travel with two teenage children
- **Status:** Have not booked this year (April)

### Interaction Walkthrough

1. Sandra logs into ClubWyndham.com. A subtle animated icon appears bottom-right: "Your Travel Guide — 1 alert."
2. Widget opens: *"Hi Sandra! You have 40,000 deposited points expiring June 30th — and your family hasn't booked yet this year. Ready to plan something?"*
3. AI presents three trip cards:
   - 7-night Wyndham Bonnet Creek, Orlando — 98,000 pts, 2BR suite, July
   - 5-night Club Pass at WorldMark Seaside — 52,000 pts
   - Beach week at Club Wyndham Clearwater — 84,000 pts
   - Each card shows exact points cost, availability window, and "Book Now" button.
4. Sandra taps "Tell me more about Clearwater." AI responds with resort highlights, suite sizes, nearby teen activities, and a packing checklist.
5. Sandra asks: *"What if we wanted to do a beach trip AND a ski trip this year?"* AI recalculates and presents a dual-trip scenario with point allocations side by side.
6. AI notes: *"To add a ski trip at Wyndham Steamboat Springs, you'd need approximately 80,000 more points. Would you like to see how a small points addition could expand your options?"*
7. Sandra books Clearwater in under 8 minutes. Expiring points are used. Ski trip is saved to wishlist for fall planning.

---

## 6. Technical Specification

### Core Architecture

| Layer | Technology | Role |
|---|---|---|
| AI Engine | Anthropic Claude API or OpenAI GPT-4o | Conversational reasoning, trip synthesis, personalized copy generation |
| Owner Data API | Existing CRM / ownership database (REST API) | Pulls points balance, VIP tier, booking history, expiry dates in real time |
| Inventory / Availability | Club Wyndham booking engine API | Confirms live availability before presenting any recommendation |
| Widget / Frontend | React.js embedded component (portal) + Chrome Extension Manifest V3 | Lightweight UI, loads on demand, no page reload required |
| Personalization Layer | Owner preference model (internal ML or rules-based v1) | Stores and updates travel preferences, past interactions, saved trips |
| Notification System | Existing email / push notification platform | Proactive alerts for expiring points, seasonal availability windows, VIP booking windows opening |

### Data Privacy & Security

- All owner PII is handled server-side
- The AI widget receives only anonymized session tokens and structured data fields — never raw PII in prompts
- All API calls authenticated via OAuth 2.0 using the owner's existing portal session
- Conversation history stored with user consent controls, subject to existing Travel + Leisure Privacy Policy
- No third-party AI model retains or trains on owner data — enterprise API agreements with Anthropic or OpenAI include data isolation clauses

### Integration Complexity

| Component | Estimated Effort |
|---|---|
| Owner Data API (if portal is already API-driven) | 6–8 weeks from API documentation access |
| AI layer (prompt engineering + testing) | 2–3 weeks |
| Widget UI (React component) | 3–4 weeks |

---

## 7. MVP Implementation Plan

### MVP Scope (90–120 Days)

| Phase | Deliverable | Timeline |
|---|---|---|
| 1 | Owner Data API: Expose points balance, expiry date, VIP tier, and last 3 bookings to a secure internal endpoint | Weeks 1–3 |
| 2 | AI Integration: Connect Claude or GPT-4o to owner data endpoint; build prompt architecture for trip recommendation logic | Weeks 3–6 |
| 3 | Widget UI: Build embedded React widget for portal; floating icon, chat panel, trip cards with Book Now deep links | Weeks 5–9 |
| 4 | Points Expiry Alerts: Email + in-widget notification triggered 60, 30, and 14 days before expiry | Weeks 7–10 |
| 5 | Beta Launch: 2,500 owner segment (mix of VIP tiers and usage patterns); gather feedback, measure booking rate vs. control group | Weeks 10–16 |
| 6 | Iteration + Full Rollout: Incorporate beta learnings; deploy to all active owners; announce at Owner Update events | Weeks 16–20 |

### MVP Success Metrics

| Metric | Target |
|---|---|
| Widget open rate (% of portal sessions with at least one widget interaction) | 25%+ within 60 days of launch |
| AI-assisted booking rate (% of widget sessions resulting in a reservation within 7 days) | 12%+ |
| Points expiry alert conversion (% of alert recipients who book before expiry vs. prior year control) | +30% improvement |
| VPC call deflection vs. 90-day prior period | −15% |
| Owner satisfaction OSAT (post-interaction NPS survey embedded in widget) | 8.5+ / 10 |

---

## 8. Long-Term Roadmap

### Phase 2: Browser Extension + Mobile Deep Integration (Months 6–12)

- Launch Chrome and Safari browser extension — owners summon the guide while browsing any travel site
- Integrate with Club Wyndham mobile app as a dedicated "My Guide" tab with push notification support
- Add Wyndham Rewards balance awareness so the AI can suggest blended points + Rewards redemptions

### Phase 3: Predictive Itinerary Planning (Months 9–18)

- AI proactively builds full vacation itineraries including flights (PlusPartners), resort activities, and dining
- "Dream Trip" feature: owners describe a dream vacation in natural language; AI builds a point-optimized version using current and projected future balances
- Multi-year planning: AI models how points accumulate across deposit years and helps plan milestone trips 2–3 years out

### Phase 4: Intelligent Ownership Advisor (Months 18–30)

- Evolves from trip planner to ownership advisor — models whether the owner's current points level matches their travel ambitions and calculates ROI of upgrading to Gold or Platinum VIP based on actual travel patterns
- Group trip coordination: AI helps owners plan multi-family or multi-unit trips, splitting points across contracts and syncing booking windows
- Anonymous owner benchmarking: *"Owners like you typically travel 2.3x per year — you've traveled once"* to motivate engagement without sales pressure

---

## 9. Budget & Next Steps

### Cost Estimates

| Scope | Estimate |
|---|---|
| Discovery Sprint (4-week cross-functional session: Marketing, IT, Owner Services) | $25,000–$40,000 |
| Full MVP build | $180,000–$280,000 (depending on existing API infrastructure) |

### Recommended Next Step

Approve a **Discovery Sprint**: 4-week cross-functional session with Marketing, IT, and Owner Services to:
1. Validate API readiness
2. Confirm AI vendor selection (Anthropic Claude vs. OpenAI GPT-4o)
3. Define the beta owner segment

---

## 10. Competitive Position

No major vacation ownership brand currently offers AI-driven, personalized, always-on travel guidance at this level. Deploying this positions Club Wyndham not just as a real estate product but as an **intelligent travel relationship** — one that owners feel is actively working for them year-round. That perception is the most durable driver of renewal, referral, and long-term revenue.
