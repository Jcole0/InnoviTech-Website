# InoviTech Implementation Roadmap

Phased delivery plan for the corporate website and online office platform. Each phase has clear **exit criteria** before the next begins.

---

## Overview

```mermaid
gantt
  title InoviTech Delivery Phases
  dateFormat YYYY-MM
  section Phase1
  Corporate site core     :p1, 2026-05, 2M
  section Phase2
  Portfolio Blog CMS      :p2, after p1, 2M
  section Phase3
  Online office core      :p3, after p2, 3M
  section Phase4
  Client portal Finance   :p4, after p3, 2M
  section Phase5
  AI Automation           :p5, after p4, 2M
```

*Timeline is indicative — adjust to team capacity.*

---

## Phase 1 — Corporate Website (MVP)

**Goal:** Credible public presence that generates leads.

### Pages

- Home (full section flow per PRD §14)  
- About Us  
- Services (single page, anchored sections)  
- Contact  

### Features

- Responsive layout with design system tokens  
- Contact form → email (Resend/SendGrid) or Formspree initially  
- WhatsApp floating button  
- Basic SEO + analytics  
- Deploy to Vercel + custom domain  

### Tech tasks

- [ ] Replace Vite starter with branded layout (header, footer, routing)  
- [ ] Add React Router  
- [ ] Implement `tokens.css` + global typography (Google Fonts)  
- [ ] Build section components: Hero, Services, Stats, Testimonials, CTA  
- [ ] Framer Motion scroll animations (optional v1.1)  

### Exit criteria

- Stakeholder sign-off on visual design  
- Contact form delivers to inbox  
- Mobile-friendly, Lighthouse ≥ 85 performance  

---

## Phase 2 — Portfolio, Blog, Careers + CMS

**Goal:** Showcase work and publish content without developers.

### Deliverables

- Portfolio grid + detail pages + filters  
- Blog listing + article template  
- Careers page + application form  
- Admin CMS (Strapi/Sanity or minimal custom admin)  

### Exit criteria

- PM can add portfolio item in &lt; 10 minutes  
- Blog post publishes with OG image  
- At least 6 portfolio entries live  

---

## Phase 3 — Online Office Core

**Goal:** Internal team runs projects in one place.

### Deliverables

- Auth (register invite-only, login, JWT, roles)  
- Staff dashboard (tasks, notifications)  
- Project management: Kanban, milestones, file upload  
- Team chat (Socket.io)  

### Architecture

- `office.inovitech.com` or `/app` SPA  
- Node API + PostgreSQL  
- Separate from marketing deploy (monorepo acceptable)  

### Exit criteria

- One real internal project tracked E2E  
- Role permissions enforced (dev vs. admin)  

---

## Phase 4 — Client Portal & Finance

**Goal:** Clients self-serve progress and payments.

### Deliverables

- Client login and project timeline  
- Design approval workflow  
- Invoice PDF + Stripe/PayPal checkout  
- Expense tracking (internal)  

### Exit criteria

- Pilot client completes approval + payment in portal  
- Finance officer exports monthly report  

---

## Phase 5 — AI, HR, Automation

**Goal:** Scale operations and differentiation.

### Deliverables

- AI chatbot on public site  
- Proposal / estimate assistant  
- HR: leave requests, employee profiles  
- Automated invoice on milestone  
- Management analytics dashboard  

### Exit criteria

- Measurable reduction in manual proposal time  
- 2FA enabled for privileged roles  

---

## Future (Post-roadmap)

| Initiative | Description |
|------------|-------------|
| InoviTech Academy | LMS, courses, certificates |
| Marketplace | Digital goods storefront |
| SaaS products | Church/school vertical apps |
| PWA / mobile shell | Office app installable on phones |

---

## Suggested sprint 0 (this week)

1. Approve PRD + design system  
2. Gather logo, 3 portfolio items, 1 testimonial  
3. Scaffold Phase 1 routes and Home hero in React  
4. Choose domain and hosting accounts  

---

## Dependency matrix

| Need | Phase |
|------|-------|
| Brand assets | 1 |
| Copywriting | 1 |
| Portfolio photography | 2 |
| Backend + DB | 3 |
| Payment provider account | 4 |
| OpenAI/API keys | 5 |

---

*See `PRD.md` for full requirements and `DESIGN_SYSTEM.md` for visual specs.*
