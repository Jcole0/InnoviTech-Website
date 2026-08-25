# Product Requirements Document (PRD)

## InoviTech Digital Platform & Online Office System

| Field | Value |
|-------|--------|
| **Product** | InoviTech Corporate Website + Online Office Platform |
| **Version** | 1.0 |
| **Status** | Draft — Phase 1 in planning |
| **Owner** | InoviTech Leadership |
| **Last updated** | May 2026 |

---

## 1. Executive Summary

InoviTech is a full-service digital company offering full-stack web development, mobile applications, 3D animation, and graphic design. This product combines a **public corporate website** (marketing, portfolio, lead generation) with an **online office platform** (internal operations, client collaboration, project delivery).

**North-star outcome:** Evolve from “a tech company website” into a **complete digital ecosystem** — agency, incubator, workspace, client portal, and software product company in one.

**Recommended tagline (primary):** *“Design. Develop. Transform.”*

**Alternates:** *Innovating the Digital Future* · *Turning Ideas Into Digital Reality* · *Where Creativity Meets Technology*

---

## 2. Company Overview

### Vision

To become one of Africa’s leading digital innovation companies by building impactful software solutions, creative digital experiences, and intelligent business systems.

### Mission

To help businesses, organizations, and individuals grow through modern technology: websites, mobile apps, branding, animation, and digital transformation.

### Brand positioning

| Attribute | Description |
|-----------|-------------|
| **Audience** | SMEs, startups, NGOs, schools, churches, enterprises |
| **Geography** | Africa-first, global delivery |
| **Differentiator** | Full-stack dev + creative media + vertical SaaS (church/school systems) |
| **Tone** | Professional, innovative, trustworthy, premium |

---

## 3. Problem & Opportunity

### Problems we solve

- Businesses lack credible digital presence and unified delivery partners.
- Clients struggle to track project progress, approvals, and payments.
- Internal teams use scattered tools (chat, spreadsheets, email) without one workspace.
- Creative and technical work are often split across vendors.

### Opportunity

A single platform that markets InoviTech, converts leads, and runs operations reduces friction, increases retention, and supports future SaaS products (academy, marketplace, vertical systems).

---

## 4. Product Scope

### In scope (platform)

| Layer | Description |
|-------|-------------|
| **A. Corporate website** | Public marketing site: services, portfolio, blog, careers, contact |
| **B. Online office** | Authenticated workspace: staff dashboard, PM, finance, HR, meetings, client portal |
| **C. Admin & CMS** | Content and business analytics for leadership |
| **D. Integrations** | Auth, payments, storage, real-time comms, AI assistants (phased) |

### Out of scope (v1 — defer)

- InoviTech Academy (full LMS)
- Marketplace for templates/plugins
- Full ERP for all verticals
- Native mobile apps for the office platform (web-first; responsive PWA acceptable)

---

## 5. Goals & Success Metrics

### Business goals

1. Present InoviTech as a professional, premium tech company  
2. Showcase portfolio and generate qualified leads  
3. Enable online service requests and consultations  
4. Operate as a digital office for staff and clients  
5. Build long-term trust and recurring revenue (maintenance, SaaS)

### KPIs (12-month targets — adjust after launch)

| Metric | Target |
|--------|--------|
| Monthly unique visitors | TBD post-launch |
| Contact / project inquiry conversion | ≥ 3% of sessions |
| Portfolio engagement (time on page) | ≥ 2 min avg |
| Client portal active users | 80% of active projects |
| Project delivery visibility | 100% milestones tracked in-system |
| Invoice payment cycle time | Reduce by 25% vs. manual |

---

## 6. User Personas & Roles

| Role | Goals | Access level |
|------|--------|--------------|
| **Visitor** | Learn services, view work, contact | Public site only |
| **Prospect / Lead** | Request quote, chat, book call | Public + forms |
| **Client** | Track project, approve designs, pay, chat | Client portal |
| **Developer** | Tasks, repos/files, standups | Project + assigned work |
| **Designer** | Upload creatives, version approvals | Project + assets |
| **Project Manager** | Boards, milestones, assignments | PM modules |
| **Finance officer** | Invoices, expenses, payroll views | Finance module |
| **HR / Admin** | Profiles, leave, recruitment | HR module |
| **Management** | Ops overview, reports | Management dashboards |
| **Super admin** | Full system, roles, CMS, security | All modules |

---

## 7. Core Services (Content Model)

Content must be reflected on **Services**, **Home**, and **Portfolio** filters.

### Software development

- Full-stack web development  
- Custom business systems  
- E-commerce platforms  
- Admin dashboards  
- APIs & integrations  

### Mobile application development

- Android, iOS, cross-platform  
- Business and educational apps  

### Creative media

- 3D animation, motion graphics, explainer videos, product visualization  

### Branding & design

- Graphic design, UI/UX, logo, social media, print  

### Digital solutions (verticals)

- Church management systems  
- School management systems  
- E-commerce, booking, **online office platforms**  

---

## 8. Public Website Requirements

### 8.1 Information architecture

```
/                 Home
/about            About Us
/services         Services (hub + anchors)
/portfolio        Portfolio (filterable)
/blog             Blog listing + /blog/:slug
/careers          Careers + applications
/contact          Contact
/login            Office login (Phase 3+)
```

### 8.2 Page specifications

#### Home

| Section | Requirements |
|---------|----------------|
| Hero | Headline, subtext, dual CTA (Start Project, View Portfolio), futuristic visual |
| Trusted by | Logo strip / client names (optional v1) |
| Services | Cards linking to service detail |
| Portfolio | Featured 3–6 projects |
| Why choose us | 4–6 value props with icons |
| Statistics | Animated counters (projects, clients, years, countries) |
| Testimonials | Carousel or grid |
| Team preview | Key roles / photos |
| Blog preview | Latest 3 posts |
| Contact CTA | Short form or link to /contact |
| Footer | Links, social, legal, newsletter |

**Hero copy (approved default)**

- **Headline:** Building Digital Solutions for the Future  
- **Subtext:** We create powerful websites, mobile applications, 3D animations, and creative digital experiences for businesses worldwide.  
- **CTAs:** Start a Project · View Portfolio  

#### About Us

Company story, vision & mission, team grid, values, why choose us.

#### Services

Dedicated blocks: Web, Mobile, 3D Animation, Graphics, UI/UX, Branding — each with description, deliverables, CTA.

#### Portfolio

Categories: Websites, Mobile Apps, Branding, 3D, Video.  
Features: filter chips, gallery grid, detail modal/page, before/after where applicable, client name (with permission).

#### Blog

Categories: Tech tutorials, design trends, business tech, AI & innovation, startup advice. CMS-managed (Phase 2).

#### Careers

Job listings, internship form, remote roles filter.

#### Contact

Contact form (name, email, service type, budget range, message), map embed, WhatsApp deep link, social links, optional live chat widget (Phase 2).

### 8.3 Non-functional (public site)

- Responsive: mobile-first, breakpoints 640 / 768 / 1024 / 1280  
- Performance: LCP &lt; 2.5s on 4G (target)  
- SEO: meta tags, Open Graph, sitemap, structured data (Organization)  
- Accessibility: WCAG 2.1 AA target  
- i18n-ready structure (English v1; French/local later optional)  

---

## 9. Online Office System Requirements

*Phases 3–5 — detailed specs here for alignment; MVP office is subset.*

### 9.1 Module map

| Module | Key features | Priority |
|--------|----------------|----------|
| Staff dashboard | Attendance, tasks, notifications, performance snapshot, team chat | P1 |
| Client portal | Progress, file upload, design approval, payments, chat, invoices | P1 |
| Project management | Kanban, assignments, milestones, deadlines, files | P1 |
| Finance | Invoices, payments, expenses, reports; salary (HR overlap) | P2 |
| Meetings & comms | Video (integrate), messaging, announcements, calendar | P2 |
| HR | Profiles, leave, payroll, recruitment pipeline | P2 |
| AI assistant | Chatbot, proposal generator, support, content assist | P3 |

### 9.2 User stories (samples)

**Client**

- As a client, I can see my project status on a timeline so I know what happens next.  
- As a client, I can approve a design version so work can proceed.  
- As a client, I can download invoices and pay online.  

**Staff**

- As a developer, I see my assigned tasks on a Kanban board.  
- As a designer, I upload deliverables tied to a milestone.  
- As management, I view revenue, active projects, and team workload.  

### 9.3 Security & compliance

- Role-based access control (RBAC)  
- JWT or session auth + optional OAuth (Google)  
- 2FA for admin and finance roles  
- SSL everywhere, activity audit logs  
- File upload scanning and size limits  
- GDPR-style data export/delete for client accounts (policy TBD)  

---

## 10. Advanced & Future Features

### AI (Phase 5)

- Proposal writer, design suggestions, support chatbot, project estimator  

### Automation

- Auto-invoice on milestone, client email notifications, marketing automation  

### Future products

- **InoviTech Academy** — courses in web, design, animation, AI tools  
- **Marketplace** — templates, graphics, plugins, UI kits  
- **SaaS** — church/school management, business ERP  

---

## 11. Admin Dashboard & CMS

| Capability | Admin action |
|------------|----------------|
| Analytics | Revenue, clients, projects, staff metrics, traffic |
| CMS | Edit pages, blog, portfolio, testimonials |
| Users | Invite staff, assign roles |
| Settings | Branding, integrations, email templates |

---

## 12. Technical Architecture (Recommended)

### Stack alignment with current repo

| Layer | Recommendation | Notes |
|-------|----------------|-------|
| **Frontend (marketing)** | React + Vite → migrate to **Next.js** when SEO/SSR needed | Current: Vite starter |
| **Styling** | Tailwind CSS + CSS variables (design tokens) | See `DESIGN_SYSTEM.md` |
| **Animation** | Framer Motion | Hero, scroll reveals |
| **Backend** | Node.js + Express **or** NestJS | REST + WebSocket |
| **Database** | PostgreSQL (primary) | Relational for PM/finance |
| **Auth** | JWT + refresh; Firebase Auth optional | |
| **Real-time** | Socket.io | Chat, notifications |
| **Files** | Cloudinary or S3 | |
| **Payments** | Stripe + PayPal; Orange Money / Mobile Money (regional) | |
| **Hosting** | Vercel (front) + DigitalOcean/AWS (API) | Cloudflare CDN |
| **Video meetings** | Integrate (Daily.co, Jitsi, or Zoom SDK) | Avoid building WebRTC v1 |

### High-level diagram

```mermaid
flowchart TB
  subgraph public [Public Website]
    Home[Marketing Pages]
    CMS[Headless CMS / Admin]
  end
  subgraph office [Online Office]
    Auth[Auth Service]
    PM[Project Management]
    Client[Client Portal]
    Finance[Finance]
    HR[HR]
    Chat[Realtime Chat]
  end
  subgraph infra [Infrastructure]
    API[Node API]
    DB[(PostgreSQL)]
    Storage[Object Storage]
    Pay[Payment Gateway]
  end
  Home --> API
  CMS --> API
  office --> API
  API --> DB
  API --> Storage
  Finance --> Pay
```

---

## 13. Design Requirements

Full tokens, typography, and UI patterns: **`docs/DESIGN_SYSTEM.md`**.

Summary:

- **Theme:** Dark futuristic UI (primary); optional light sections for contrast  
- **Personality:** Modern, innovative, premium, clean  
- **Effects:** Glassmorphism, gradients, smooth motion, floating cards, selective 3D  

---

## 14. Domain & Brand Assets Checklist

### Domains (priority order)

1. inovitech.com  
2. inovitech.africa  
3. inovitechlabs.com  
4. inovitechdigital.com  
5. inovitechsolutions.com  

### Assets needed before Phase 1 launch

- [ ] Logo (SVG + PNG, light/dark variants)  
- [ ] Favicon  
- [ ] OG image (1200×630)  
- [ ] Service icons / illustrations  
- [ ] 6+ portfolio case studies (copy + images)  
- [ ] 3+ testimonials  
- [ ] Team photos and bios  
- [ ] Legal: Privacy Policy, Terms of Service  
- [ ] Business email (hello@inovitech.com)  
- [ ] Social profiles (LinkedIn, Instagram, Facebook, YouTube, Behance)  

---

## 15. Social & Content Strategy

**Platforms:** Facebook, Instagram, TikTok, LinkedIn, YouTube, Behance, Dribbble  

**Content pillars:** UI showcases, before/after, coding shorts, animation reels, tutorials, client stories  

Website blog and social should cross-link; CMS tags sync with campaign themes.

---

## 16. Revenue Streams

| Stream | Type |
|--------|------|
| Website & app development | Project-based |
| Maintenance retainers | Recurring |
| Branding & animation | Project-based |
| Hosting & domains | Recurring |
| SaaS subscriptions | Recurring (future) |
| Training (Academy) | Course fees (future) |

---

## 17. Development Phases & Deliverables

See **`docs/ROADMAP.md`** for sprint-level breakdown.

| Phase | Focus | Exit criteria |
|-------|--------|----------------|
| **1** | Corporate website (Home, About, Services, Contact) | Live deploy, forms working, brand applied |
| **2** | Portfolio, Blog, Careers + CMS | Admin can publish without code |
| **3** | Online office core (auth, dashboard, PM Kanban) | Staff daily use possible |
| **4** | Client portal + finance basics | Clients track + pay one project E2E |
| **5** | AI, automation, HR, advanced analytics | Documented ROI on ops time saved |

---

## 18. Team Structure (Operational)

**Technical:** Frontend, Backend, Mobile, UI/UX, DevOps  
**Creative:** Graphic designer, 3D animator, video editor  
**Business:** Project manager, marketing, sales  

*MVP Phase 1 can run with 1–2 full-stack + 1 designer.*

---

## 19. Risks & Mitigations

| Risk | Mitigation |
|------|------------|
| Scope creep (office + website together) | Strict phase gates; MVP per phase |
| Payment integration complexity (Mobile Money) | Start Stripe/PayPal; regional provider Phase 4 |
| Real-time/video cost | Use third-party APIs |
| Content delays | Launch with 3 portfolio items + placeholder blog |
| Security breach | RBAC, audit logs, pen test before client payments |

---

## 20. Acceptance Criteria (Phase 1 MVP)

- [ ] All Phase 1 routes render on mobile and desktop  
- [ ] Brand colors and typography match design system  
- [ ] Contact form submits to email or CRM webhook  
- [ ] Lighthouse performance ≥ 85, accessibility ≥ 90  
- [ ] Analytics connected (e.g. Plausible / GA4)  
- [ ] SSL and custom domain configured  

---

## 21. Open Questions

1. Primary market country for payments (Orange Money vs. M-Pesa vs. Stripe)?  
2. Will online office be subdomain (`office.inovitech.com`) or path (`/app`)?  
3. Preferred CMS: custom admin vs. Sanity/Strapi?  
4. Video meeting: build vs. embed?  
5. Languages at launch (English only vs. bilingual)?  

---

## 22. Appendix

- Design system: `docs/DESIGN_SYSTEM.md`  
- Implementation roadmap: `docs/ROADMAP.md`  
- Brand CSS tokens: `src/styles/tokens.css`  

---

*Document maintained by InoviTech. Update version table when scope changes.*
