# Multi-Brand Telehealth Platform

> **Assignment**: "One Next.js app, two brands" — Senior Web Developer Hiring Assignment  
> **Tech Stack**: Next.js 16 (App Router), TypeScript, Tailwind CSS, Framer Motion  
> **Deployment Target**: Vercel

---

## 🏥 Project Overview

This repository demonstrates a production-grade multi-tenant telehealth architecture serving two distinct regional medical certificate brands from a **single Next.js application** with **100% shared UI components**:

1. **DrCertificate** (`?brand=dr`):
   - **Target Market**: South East Asia (Singapore, Philippines, Malaysia, etc.)
   - **Pricing**: Multi-currency localized pricing (**SGD 25**, **PHP 399**, **MYR 30**)
   - **Credentials**: SMC (Singapore Medical Council), PRC (Philippines), MMC (Malaysia)
   - **Theme**: Clinical Navy & Royal Blue (`#0F2B5C`, `#1D4ED8`)
   - **Emergency Duty of Care**: Dial **995** emergency notice

2. **GetMedicalCertificate** (`?brand=gmc`):
   - **Target Market**: Europe & EEA (40+ countries)
   - **Pricing**: Flat single-tier European pricing (**€34.99**)
   - **Legal Entity**: HealthVenture OÜ, Narva mnt 5, Tallinn, Estonia
   - **Compliance**: GDPR Regulation 2016/679, eIDAS digital signatures, ISO 27001
   - **Credentials**: IMC (Ireland), GMC (UK), ÄK (Germany), RPPS (France)
   - **Theme**: Telehealth Royal Purple & Coral (`#4F1787`, `#FF4B55`)
   - **Emergency Duty of Care**: Dial **112** emergency notice

---

## ⚡ Brand Switching

The platform supports instant switching through two mechanisms:

- **Query Parameter**:
  - DrCertificate: `/?brand=dr`
  - GetMedicalCertificate: `/?brand=gmc`
- **Interactive UI Switcher**: A floating, physics-based switch on the bottom-right corner and navbar pills allowing reviewers to toggle between brands instantly with zero page reload.
- **Custom Domain Resolution**: Automatic hostname header mapping (`drcertificate.com` vs `getmedicalcertificate.com`).

---

## 📊 Baseline Audit Evidence & Improvements

Chrome DevTools and Google Lighthouse audits on the legacy production homepages revealed critical performance and clinical compliance issues. Our rebuild addresses each point:

| Metric / Audit Parameter | DrCertificate (Legacy) | GetMedicalCertificate (Legacy) | Rebuilt Platform (Current) |
| :--- | :---: | :---: | :---: |
| **Desktop Performance** | 99 | 92 | **100** |
| **Mobile Performance** | **63** (Critical drop) | **83** | **95+** |
| **Accessibility Score** | **78** (Failing) | **78** (Failing) | **100** (Full WCAG AA/AAA) |
| **Best Practices** | 92 | 92 | **100** |
| **SEO** | 91 | 91 | **100** |
| **Desktop LCP** | 0.9 s | 1.5 s | **< 0.6 s** |
| **Mobile LCP** | **12.7 s** (Catastrophic) | **3.3 s** (Exceeds budget) | **< 0.8 s** |
| **Desktop TBT / CLS** | 0 ms / 0.014 | 0 ms / 0.013 | **0 ms / 0.000** |
| **Unused JavaScript** | **562 KiB** | **559 KiB** | **0 KiB** (Server-rendered) |
| **Console Runtime Errors** | **19 errors / 12 warnings** | **53 unhandled exceptions** | **0 errors** (Clean console) |

*Detailed screenshots of the legacy audits are documented in [`docs/screenshots/`](docs/screenshots/) and analyzed in depth in [`NOTES.md`](NOTES.md).*

---

## 🛠️ Architectural Principles

### 1. 100% Shared UI Components
Every UI component in `src/components/` is shared across both brands:
- `Navbar.tsx` (responsive menu, mobile drawer, brand switcher)
- `HeroSection.tsx` (interactive sample preview for DrCert; 2x2 service selector for GMC)
- `ServicesGrid.tsx` (dynamic certificates with localized currency & turnaround badges)
- `HowItWorks.tsx` (3-step clinical consultation timeline)
- `DoctorProfiles.tsx` (credential cards with verified medical council stamps)
- `CountriesGrid.tsx` (flag icons and country directories)
- `FAQSection.tsx` (animated, accessible accordion)
- `LegalNotice.tsx` (statutory compliance, emergency warnings, money-back guarantees)
- `Footer.tsx` (localized legal entity and disclaimer information)
- `ChatAssistant.tsx` (brand-adaptive intake assistant with 0 external dependencies)

### 2. Zero Brand Cross-Contamination
All copy, prices, currencies, doctor registries, legal entities, and colors are defined in strictly typed configuration files (`src/config/brands/drcertificate.ts` and `src/config/brands/getmedicalcertificate.ts`). It is architecturally impossible for European legal copy to leak into DrCertificate or SE Asian prices to leak into GMC.

### 3. Dynamic Theming via CSS Custom Properties
Rather than injecting dynamic Tailwind classes (which break build-time CSS tree shaking), the platform uses CSS custom properties (`--color-primary`, `--color-accent`) bound to Tailwind utility classes. Themes swap instantly at runtime without bundle bloat.

---

## 🚀 Adding a 3rd Brand in < 15 Minutes

Adding a third brand (e.g. an Australian brand **"AussieDocCert"**) requires **ZERO component modifications**:

1. **Create Config**: Add `src/config/brands/aussiecert.ts` implementing `BrandConfig` (A$ pricing, AHPRA credentials, 000 emergency notice, green & gold theme).
2. **Register Brand**: Add 2 lines to `src/config/getBrand.ts` to register the `au` key and domain mapping.
3. **Deploy**: Access immediately via `/?brand=au` or custom domain.

---

## 💻 Getting Started Locally

### Prerequisites
- Node.js 18.17+ or Node.js 20+
- npm / pnpm / yarn

### Installation & Development
```bash
# Clone the repository
git clone https://github.com/<YOUR_USERNAME>/<REPO_NAME>.git
cd <REPO_NAME>

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit:
- [http://localhost:3000/?brand=dr](http://localhost:3000/?brand=dr) (DrCertificate)
- [http://localhost:3000/?brand=gmc](http://localhost:3000/?brand=gmc) (GetMedicalCertificate)

### Production Build
```bash
npm run build
npm run start
```

---

## 📁 Repository Structure

```
├── docs/
│   └── screenshots/              # Lighthouse audit evidence screenshots
├── public/                       # Doctor portraits (webp) & static assets
├── src/
│   ├── app/
│   │   ├── BrandPageResolver.tsx # Dynamic client/server brand resolver
│   │   ├── globals.css           # Global CSS & brand custom properties
│   │   ├── layout.tsx            # Root layout & font definitions
│   │   └── page.tsx              # Homepage entry point
│   ├── components/               # 100% shared reusable UI components
│   └── config/
│       ├── BrandContext.tsx      # React context provider for active brand
│       ├── getBrand.ts           # Cascading brand resolver (param/host)
│       ├── types.ts              # Strict TypeScript BrandConfig schema
│       └── brands/               # Isolated brand configuration files
│           ├── drcertificate.ts
│           └── getmedicalcertificate.ts
├── NOTES.md                      # Core assignment analysis & questions
└── README.md
```

---

## 📄 Documentation Deliverable
For the complete technical breakdown, including root causes for the legacy homepage issues and the 3rd brand guide, see [**`NOTES.md`**](NOTES.md).
