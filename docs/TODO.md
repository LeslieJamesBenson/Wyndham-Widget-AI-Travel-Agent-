# TODO — AI-Powered Personal Travel Guide

Track build progress from v0 scaffold through MVP launch.

---

## Phase 0 — Project Setup

- [x] Create project folder structure
- [x] Create test site (mock portal HTML/CSS)
- [x] Create mock owner data (`mock-data.js`)
- [x] Write product specification (`specification.md`)
- [x] Initialize `package.json` at repo root (monorepo workspaces)
- [x] Initialize `widget/package.json` (React, TypeScript, Vite)
- [x] Initialize `api/package.json` (Node, Express, TypeScript, Anthropic SDK)
- [x] Configure `tsconfig.json` for widget and api
- [x] Set up `.env.example` with required environment variables (API keys, ports)
- [x] Set up `.gitignore`

---

## Phase 1 — Shared Types

- [x] Define `Owner` type (points, tier, expiry, preferences)
- [x] Define `TripRecommendation` type (resort, points cost, dates, unit type)
- [x] Define `ChatMessage` type (role, content, timestamp)
- [x] Define `PointsAlert` type (amount, expiry date, days remaining)
- [x] Define `VIPTier` enum (Standard, Gold, Platinum, Presidential)
- [x] Define `BookingHistory` type
- [x] Export all from `shared/types/index.ts`

---

## Phase 2 — API Backend

### Server
- [x] Set up Express server in `api/src/server.ts`
- [x] Add JSON body parser middleware
- [x] Add CORS config for local widget dev
- [x] Mount all route files

### Auth Middleware
- [x] Implement session token validation in `auth.ts`
- [x] Attach verified owner identity to `req` object
- [x] Return 401 for unauthenticated requests
- [x] In dev mode: bypass auth and use `MOCK_OWNER` from mock data

### Owner Data Service
- [x] Implement `ownerDataService.ts` to fetch owner by ID
- [x] In dev mode: return mock data from `mock-data.js`
- [x] Normalize response into shared `Owner` type

### Owner Route
- [x] `GET /api/owner/:id` — return owner data via `ownerDataService`

### AI Service
- [x] Initialize Anthropic SDK client in `claudeClient.ts`
- [x] Implement `promptBuilder.ts` — inject owner data into system prompt
- [x] System prompt must include: points balance, expiry dates, VIP tier, booking history, saved resorts, family preferences
- [x] Implement chat call with message history support

### Chat Route
- [x] `POST /api/chat` — accept message + owner context, return AI response
- [x] Pass owner data + conversation history to `promptBuilder`
- [x] Return AI response as JSON

### Recommendations Route
- [x] `GET /api/recommendations` — return 3 AI-generated trip cards on widget open
- [x] Base recommendations on available points, expiry urgency, and past travel patterns

### Expiry Alert Service
- [x] `expiryAlertService.ts` — detect if deposited points expiry is within 60 / 30 / 14 days
- [x] Return alert payload if threshold is met
- [x] Trigger in-widget alert on owner session load

---

## Phase 3 — Widget Frontend

### App Shell
- [x] Set up Vite + React + TypeScript in `widget/`
- [x] Mount app into `<div id="travel-guide-widget">` in `index.html`
- [x] Wrap app in `OwnerContext` provider

### Owner Context
- [x] `OwnerContext.tsx` — fetch and store owner data on mount
- [x] Expose points, tier, expiry alerts, and preferences to all components

### Hooks
- [x] `useOwnerData.ts` — call `GET /api/owner/:id`, return data + loading + error state
- [x] `useAIGuide.ts` — manage conversation thread, send messages to `POST /api/chat`, append responses

### PointsAlert Component
- [x] Render dismissible banner if expiry alert is active
- [x] Show points amount, expiry date, and days remaining
- [x] Include CTA that opens the widget

### TripCard Component
- [x] Display resort name, points cost, unit type, and travel dates
- [x] "Book Now" button deep-links to Club Wyndham booking engine
- [x] "Save for Later" button adds trip to wishlist

### ChatPanel Component
- [x] Render scrollable conversation thread
- [x] Text input + send button
- [x] Show loading indicator while waiting for AI response
- [x] Render trip cards inline when AI returns recommendations

### TravelGuideWidget Component
- [x] Floating icon fixed to bottom-right of viewport
- [x] Show unread alert badge when expiry alert is active
- [x] Toggle open/close for ChatPanel
- [x] Animate open/close transition

---

## Phase 4 — Integration & Dev Testing

- [ ] Confirm widget mounts correctly inside `test-site/index.html`
- [ ] Confirm mock data flows from `mock-data.js` → API → widget
- [ ] Test chat flow end-to-end with real Claude API response
- [ ] Test points expiry alert triggers and displays correctly
- [ ] Test "Book Now" deep link format
- [ ] Test widget open/close toggle and badge behavior
- [ ] Verify no PII appears in raw AI prompt logs

---

## Phase 5 — MVP Polish

- [ ] Match widget visual style to Wyndham navy/gold brand colors
- [ ] Make widget responsive for smaller portal viewports
- [ ] Add post-interaction NPS prompt inside widget
- [ ] Add "Saved for Later" wishlist persistence (localStorage for dev)
- [ ] Add 60 / 30 / 14-day expiry email notification templates
- [ ] Write basic error states for failed API calls in the widget

---

## Phase 6 — Beta Prep

- [ ] Deploy API to staging environment
- [ ] Build and embed widget bundle into staging portal
- [ ] Define beta owner segment (2,500 owners — mix of VIP tiers and usage patterns)
- [ ] Set up analytics events: widget open, message sent, trip card clicked, booking initiated
- [ ] Establish control group for booking rate comparison
- [ ] Configure post-interaction NPS survey
- [ ] Internal QA pass across owner profiles (Standard, Gold, Platinum)

---

## Backlog (Post-MVP)

- [ ] Chrome browser extension (Manifest V3)
- [ ] Safari extension
- [ ] Mobile app "My Guide" tab
- [ ] Wyndham Rewards balance integration into recommendations
- [ ] Dream Trip natural language input
- [ ] Multi-year points planning view
- [ ] Dual-trip point split calculator
- [ ] Group / multi-unit trip coordination
- [ ] Owner benchmarking ("owners like you travel 2.3x/year")
- [ ] Upgrade ROI modeler (Gold → Platinum projection)
