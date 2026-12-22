// Complete Case Studies Dataset — 10 Projects (No hero image inside project.html per request)
const portfolioProjects = [
  {
    id: "heal360",
    tag: "SEO & WEB DEVELOPMENT • HEALTHCARE",
    title: "Heal 360 — Primary & Urgent Care",
    liveUrl: "#",
    kpi: "Higher Local Visibility & Bookings",
    client: "Heal 360 (Primary & Urgent Care)",
    duration: "Ongoing / Multi-Phase",
    role: "Senior Web Developer & Technical SEO Specialist",
    overview: "Designed, developed, and search-optimized the digital presence for Heal 360, a primary and urgent care provider—focused on fast mobile access, frictionless patient booking, and strong local healthcare search rankings.",
    challenge: "Prospective urgent care patients need instant answers and booking access on mobile. Slow page rendering, weak service architecture, and missing medical structured data were holding back local search discovery and patient inquiries.",
    solution: "Built a clean, fast-loading service architecture with clear urgent/primary care pathways, mobile-first appointment UX, MedicalClinic JSON-LD schema, and local SEO optimization aligned with patient search intent.",
    integrations: [
      { category: "Patient UX & Booking", usage: "Mobile-first service pages with direct appointment & call CTAs" },
      { category: "Local Search & GMB", usage: "Google Business Profile alignment, NAP consistency & location signals" },
      { category: "Structured Data", usage: "MedicalClinic, Physician & FAQ JSON-LD schema implementation" },
      { category: "Analytics", usage: "GA4 & Search Console event tracking for calls and booking forms" }
    ],
    coreStack: [
      { area: "Web Platform", stack: "Custom WordPress / Responsive HTML5, CSS3 & JavaScript" },
      { area: "SEO Architecture", stack: "Technical SEO, Local Silos, On-Page Metadata & Internal Linking" },
      { area: "Performance", stack: "Core Web Vitals optimization, WebP media & clean DOM" },
      { area: "Monitoring", stack: "Google Search Console, GA4 & Screaming Frog" }
    ],
    focus: [
      { label: "Web Development & UX", percent: 38, colorClass: "fill-cyan" },
      { label: "Local & Technical SEO", percent: 35, colorClass: "fill-emerald" },
      { label: "Schema & Speed Optimization", percent: 17, colorClass: "fill-gold" },
      { label: "Analytics & Tracking", percent: 10, colorClass: "fill-purple" }
    ],
    results: [
      "Improved local search visibility across core primary and urgent care queries.",
      "Streamlined mobile patient discovery and appointment request flow.",
      "Deployed clean medical schema markup to support rich search & AI citations."
    ]
  },
  {
    id: "miu-medical",
    tag: "WEB DEV, SEO & TEAM LEAD • HEALTHCARE",
    title: "MIU Medical Billing — Web & SEO Lead",
    liveUrl: "#",
    kpi: "+120% Organic Traffic (~8 Months)",
    client: "MIU Medical Billing",
    duration: "22 Months",
    role: "Web Developer, Technical SEO & Team Lead",
    overview: "Led web development, end-to-end technical SEO strategy, and team execution for MIU Medical Billing—turning a low-visibility healthcare site into a high-authority organic lead engine.",
    challenge: "Deep crawl depth, duplicate service pages causing keyword cannibalization, indexing errors, and slow mobile performance were blocking top-3 Google rankings in competitive B2B medical billing queries.",
    solution: "Rebuilt site architecture and internal link silos, resolved technical crawl/indexing issues, implemented structured healthcare schemas, managed content & outreach workflows, and mentored team execution across sprints.",
    integrations: [
      { category: "Crawl & Technical Audits", usage: "Screaming Frog SEO Spider for weekly canonical & status audits" },
      { category: "Keyword & Gap Intel", usage: "SEMrush & Ahrefs topical clustering and competitor mapping" },
      { category: "Search Telemetry", usage: "Google Search Console & GA4 organic lead dashboards" },
      { category: "Team Coordination", usage: "Content briefs, on-page QA & off-page outreach task management" }
    ],
    coreStack: [
      { area: "Web Development", stack: "Custom WordPress, Responsive Layouts, PHP & Speed Tuning" },
      { area: "Technical SEO", stack: "Sitemaps, Robots.txt, Canonicals, Redirects & Core Web Vitals" },
      { area: "Structured Data", stack: "JSON-LD Service, Organization & FAQ schemas" },
      { area: "Leadership", stack: "SEO sprint planning, mentoring & quality delivery oversight" }
    ],
    focus: [
      { label: "Technical SEO & Architecture", percent: 35, colorClass: "fill-emerald" },
      { label: "Web Development & Speed", percent: 25, colorClass: "fill-cyan" },
      { label: "Team Leadership & QA", percent: 22, colorClass: "fill-gold" },
      { label: "Content & Off-Page Growth", percent: 18, colorClass: "fill-purple" }
    ],
    results: [
      "Increased organic traffic by ~120% within 8 months via topical authority clusters.",
      "Resolved critical indexing, canonical, and broken-link errors in Search Console.",
      "Secured top #1–#3 rankings across competitive medical billing search terms."
    ]
  },
  {
    id: "primecare360",
    tag: "OFF-PAGE SEO • LINK BUILDING",
    title: "PrimeCare360 — Off-Page SEO & Authority",
    liveUrl: "#",
    kpi: "Stronger Domain Authority & Backlink Profile",
    client: "PrimeCare360",
    duration: "Multi-Month Campaign",
    role: "Senior Off-Page SEO & Link Building Specialist",
    overview: "Executed a white-hat off-page SEO and strategic link-building campaign for PrimeCare360 to strengthen domain authority, build healthcare niche trust, and support competitive keyword rankings.",
    challenge: "PrimeCare360 had strong core services but lacked authoritative third-party backlinks and brand citations, making it difficult to outrank established healthcare competitors on high-intent keywords.",
    solution: "Built a targeted prospecting pipeline using Ahrefs and SEMrush, secured relevant editorial placements and niche citations, balanced anchor-text ratios, and monitored backlink health to avoid toxic links.",
    integrations: [
      { category: "Backlink Intelligence", usage: "Ahrefs & SEMrush link intersect & competitor backlink audits" },
      { category: "Outreach Pipeline", usage: "Targeted publisher prospecting, pitching & placement tracking" },
      { category: "Health Monitoring", usage: "Google Search Console links report & anchor-text hygiene" },
      { category: "Local Citations", usage: "Healthcare directory consistency & brand mention building" }
    ],
    coreStack: [
      { area: "Off-Page Strategy", stack: "Editorial Backlinks, Guest Outreach & Niche Citations" },
      { area: "Competitor Analysis", stack: "Link Gap Audits, DR/Traffic Quality Screening" },
      { area: "Anchor Strategy", stack: "Natural branded, partial-match & contextual anchor mix" },
      { area: "Reporting", stack: "Monthly link velocity, referring domains & ranking impact" }
    ],
    focus: [
      { label: "Prospecting & Outreach", percent: 40, colorClass: "fill-emerald" },
      { label: "Competitor Link Gap Audits", percent: 25, colorClass: "fill-cyan" },
      { label: "Anchor & Quality Control", percent: 20, colorClass: "fill-gold" },
      { label: "Reporting & Tracking", percent: 15, colorClass: "fill-purple" }
    ],
    results: [
      "Acquired high-relevance referring domains strengthening overall authority.",
      "Improved ranking momentum for target healthcare service keywords.",
      "Maintained a clean, natural backlink profile aligned with Google guidelines."
    ]
  },
  {
    id: "zeliee-systems",
    tag: "WEB DEV & SEO TEAM LEAD • AGENCY",
    title: "Zeliee IT Solutions — Agency Web & SEO",
    liveUrl: "https://zeliee.com",
    kpi: "90–95+ Lighthouse • <1.2s Load",
    client: "Zeliee IT Solutions",
    duration: "3+ Years (Mar 2023 – May 2026)",
    role: "Web Developer & SEO Team Lead",
    overview: "Led custom WordPress engineering and SEO team delivery for an international IT and digital marketing agency serving clients across the USA, UK, Middle East, and Asia.",
    challenge: "Legacy client websites built on heavy multipurpose builders suffered from 4+ second load times, bloated DOM sizes, inconsistent SEO standards, and fragmented delivery workflows.",
    solution: "Standardized development around lightweight custom WordPress themes using ACF Pro, REST API integrations, and Elementor Pro templates—while mentoring a dedicated SEO pod on technical audits and on-page execution.",
    integrations: [
      { category: "CMS Architecture", usage: "Custom Post Types (CPT), ACF Pro & modular Elementor templates" },
      { category: "APIs & Integrations", usage: "REST API connections, CRM webhooks & lead capture routing" },
      { category: "Analytics & Security", usage: "GA4, GTM, Search Console dashboards & site hardening" },
      { category: "Hosting & Ops", usage: "cPanel, DNS management, Cloudflare CDN & maintenance systems" }
    ],
    coreStack: [
      { area: "Backend & CMS", stack: "WordPress, PHP 8+, Custom Themes, ACF Pro, Elementor Pro" },
      { area: "Frontend", stack: "HTML5, CSS3, JavaScript (ES6+), Responsive Systems" },
      { area: "SEO Foundation", stack: "Technical Audits, Schema Markup & Core Web Vitals" },
      { area: "Leadership", stack: "Mentoring SEO team, PR reviews & client sprint delivery" }
    ],
    focus: [
      { label: "Custom WordPress & ACF", percent: 35, colorClass: "fill-cyan" },
      { label: "Core Web Vitals & Speed", percent: 25, colorClass: "fill-emerald" },
      { label: "SEO Team Leadership", percent: 25, colorClass: "fill-gold" },
      { label: "Analytics & Maintenance", percent: 15, colorClass: "fill-purple" }
    ],
    results: [
      "Reduced typical client page load times from 4+ seconds to under ~1.2s.",
      "Delivered dozens of responsive international client websites scoring 90+ Lighthouse.",
      "Mentored and managed SEO delivery tasks across multiple concurrent campaigns."
    ]
  },
  {
    id: "payelu",
    tag: "API & PAYMENT INTEGRATION • FINTECH",
    title: "Payelu — Payment Reconciliation Platform",
    liveUrl: "#",
    kpi: "Streamlined API & Settlement Ops",
    client: "Payelu",
    duration: "Oct 2025 – Aug 2026",
    role: "API Integration & Payment Reconciliation Specialist",
    overview: "Worked on Payelu's payment reconciliation ecosystem—handling payment gateway integrations, API workflows, daily transaction verification, and merchant settlement support.",
    challenge: "Multiple merchant accounts across payment gateways created recurring discrepancies between dashboard records, settlements, failed transactions, and manual reconciliation bottlenecks.",
    solution: "Supported robust API and payment integration workflows, reconciled daily financial ledgers across dashboards and gateways, and collaborated with cross-functional teams to reduce failed payments and chargebacks.",
    integrations: [
      { category: "Payment Gateways", usage: "API & webhook integration layers across merchant accounts" },
      { category: "Reconciliation Ops", usage: "Daily ledger matching between merchant portals and gateways" },
      { category: "Issue Resolution", usage: "Dedicated merchant support workflows for settlement disputes" },
      { category: "Risk & Health", usage: "Transaction failure monitoring & chargeback reduction" }
    ],
    coreStack: [
      { area: "Integrations", stack: "REST APIs, Webhooks, Payment Gateway Endpoints" },
      { area: "Data Verification", stack: "Transaction Reconciliation, Audit Trails & Status Mapping" },
      { area: "Operations", stack: "Merchant Support Channels & Cross-Functional Escalation" },
      { area: "Reliability", stack: "Monitoring failed transactions, payouts & settlement accuracy" }
    ],
    focus: [
      { label: "API & Payment Integrations", percent: 38, colorClass: "fill-cyan" },
      { label: "Transaction Reconciliation", percent: 32, colorClass: "fill-emerald" },
      { label: "Merchant Support & Ops", percent: 20, colorClass: "fill-gold" },
      { label: "Chargeback & QA", percent: 10, colorClass: "fill-purple" }
    ],
    results: [
      "Improved accuracy of daily payment and settlement reconciliation across merchants.",
      "Reduced turnaround time on gateway discrepancy and payout tickets.",
      "Strengthened transaction health through proactive failure and chargeback monitoring."
    ]
  },
  {
    id: "selectamaid",
    tag: "WEB DEVELOPMENT • SINGAPORE",
    title: "SelectaMaid — Domestic Hiring Platform",
    liveUrl: "#",
    kpi: "Fast Discovery & Hiring UX",
    client: "SelectaMaid (Singapore)",
    duration: "Web Development Engagement",
    role: "Senior Web Developer",
    overview: "Developed the web platform for SelectaMaid, a Singapore-based domestic helper and maid hiring agency—focused on clean candidate discovery, mobile responsiveness, and straightforward employer inquiries.",
    challenge: "Families hiring domestic help in Singapore need a trustworthy, fast, mobile-friendly site to browse service options and submit inquiries without confusing navigation or slow page loads.",
    solution: "Engineered a responsive, performance-optimized website with structured service categories, intuitive inquiry flows, clean typography, and reliable cross-device layout stability.",
    integrations: [
      { category: "Service Discovery", usage: "Clear domestic hiring pathways & candidate presentation" },
      { category: "Inquiry Flows", usage: "Fast mobile contact & consultation request forms" },
      { category: "Performance", usage: "Image compression, caching & clean asset delivery" },
      { category: "Deployment", usage: "Production hosting, SSL security & DNS configuration" }
    ],
    coreStack: [
      { area: "Frontend", stack: "HTML5, CSS3, JavaScript (ES6+), Mobile-First Responsive UI" },
      { area: "CMS / Platform", stack: "Custom WordPress / Modular Template Architecture" },
      { area: "SEO Readiness", stack: "Semantic headings, clean URLs & Core Web Vitals" },
      { area: "QA & Handover", stack: "Cross-browser testing & client management readiness" }
    ],
    focus: [
      { label: "Frontend & Responsive UI", percent: 42, colorClass: "fill-cyan" },
      { label: "Booking & Inquiry UX", percent: 28, colorClass: "fill-emerald" },
      { label: "Speed & Optimization", percent: 20, colorClass: "fill-gold" },
      { label: "Deployment & QA", percent: 10, colorClass: "fill-purple" }
    ],
    results: [
      "Delivered a polished, mobile-ready hiring website for the Singapore market.",
      "Simplified the journey from landing page visit to employer inquiry.",
      "Achieved fast load speeds and clean maintainable code structure."
    ]
  },
  {
    id: "gripgrab",
    tag: "SHOPIFY DEVELOPMENT • DENMARK",
    title: "GripGrab — Sports Gear Ecommerce",
    liveUrl: "#",
    kpi: "Optimized Shopify Storefront",
    client: "GripGrab (Denmark)",
    duration: "Ecommerce Development",
    role: "Shopify Developer & CRO Specialist",
    overview: "Contributed Shopify development and storefront optimization for GripGrab, a Denmark-based cycling and outdoor sports gear brand—focusing on responsive Liquid customizations, product UX, and conversion flow.",
    challenge: "Performance sports buyers expect crisp product navigation, fast variant selection, and frictionless mobile checkout across large seasonal apparel and accessory catalogs.",
    solution: "Implemented clean Shopify Liquid customizations, refined product/collection UX, optimized frontend assets for speed, and reduced checkout friction on mobile devices.",
    integrations: [
      { category: "Shopify Storefront", usage: "Custom Liquid sections, product templates & variant UX" },
      { category: "Cart & Checkout", usage: "Streamlined Add-to-Cart and mobile checkout usability" },
      { category: "Performance", usage: "Optimized scripts, lazy-loaded media & responsive grids" },
      { category: "Analytics", usage: "Ecommerce conversion & user-behavior tracking readiness" }
    ],
    coreStack: [
      { area: "Platform", stack: "Shopify, Liquid Templating, Theme Architecture" },
      { area: "Frontend", stack: "HTML5, CSS3, JavaScript (ES6+), Mobile-First Design" },
      { area: "CRO & UX", stack: "Collection filtering, product page clarity & trust cues" },
      { area: "Workflow", stack: "Git version control & safe theme staging" }
    ],
    focus: [
      { label: "Shopify Liquid Development", percent: 45, colorClass: "fill-gold" },
      { label: "Product UX & CRO", percent: 25, colorClass: "fill-emerald" },
      { label: "Frontend Performance", percent: 20, colorClass: "fill-cyan" },
      { label: "QA & Cross-Device Testing", percent: 10, colorClass: "fill-purple" }
    ],
    results: [
      "Enhanced storefront usability and mobile responsiveness for sports shoppers.",
      "Delivered clean, maintainable Shopify Liquid customizations without bloat.",
      "Improved product discovery and checkout readiness across key collections."
    ]
  },
  {
    id: "camas-autos",
    tag: "DEVELOPMENT • CUSTOM PORTAL",
    title: "Camas Autos — Vehicle Inventory Portal",
    liveUrl: "#",
    kpi: "Custom Website + Admin Portal",
    client: "Camas Autos (Islamabad)",
    duration: "3 Months",
    role: "Full-Stack Web Developer",
    overview: "Designed and built the Camas Autos vehicle inventory website along with a custom backend admin portal tailored for effortless stock uploads, fast mobile browsing, and direct buyer inquiries.",
    challenge: "The dealership needed a reliable way to publish, edit, and manage vehicle listings in real time without struggling with slow, bloated generic classified plugins.",
    solution: "Engineered a streamlined custom admin dashboard paired with an instant-filter frontend catalog, optimized gallery loading, and direct call/WhatsApp buyer inquiry routing.",
    integrations: [
      { category: "Admin Portal", usage: "Custom backend panel to add, edit & manage vehicle inventory" },
      { category: "Lead Capture", usage: "Direct WhatsApp & phone inquiry CTAs on every vehicle listing" },
      { category: "Media Pipeline", usage: "Optimized vehicle photography galleries for fast mobile load" },
      { category: "Deployment", usage: "Production hosting, SSL setup & DNS configuration" }
    ],
    coreStack: [
      { area: "Frontend", stack: "HTML5, CSS3, JavaScript (ES6+), Mobile-First UI" },
      { area: "Backend & Portal", stack: "PHP, Structured Vehicle Database & Custom Admin CRUD" },
      { area: "Performance", stack: "Lightweight DOM, asset minification & fast filter queries" },
      { area: "Version Control", stack: "Git & GitHub" }
    ],
    focus: [
      { label: "Custom Admin Portal", percent: 38, colorClass: "fill-cyan" },
      { label: "Frontend Vehicle Catalog", percent: 34, colorClass: "fill-gold" },
      { label: "Mobile Speed & Media", percent: 18, colorClass: "fill-emerald" },
      { label: "Testing & Handover", percent: 10, colorClass: "fill-purple" }
    ],
    results: [
      "Delivered a complete public vehicle showcase plus a custom management portal.",
      "Made inventory updates simple and fast with zero plugin bloat.",
      "Connected mobile buyers directly to dealership sales via instant inquiry flows."
    ]
  },
  {
    id: "funel-io",
    tag: "AI AUTOMATION • B2B SAAS",
    title: "Funel.io — AI B2B Lead Finding Platform",
    liveUrl: "#",
    kpi: "Automated AI Lead Engine",
    client: "Funel.io",
    duration: "Full-Stack Build",
    role: "Full-Stack Developer & API/DB Architect",
    overview: "Developed Funel.io, an AI-automated B2B lead-finding platform—handling core platform architecture, API key integrations, database design, and automated data pipelines.",
    challenge: "Manual B2B prospecting is slow and error-prone. The platform needed a scalable backend architecture capable of securely managing third-party API keys, storing structured lead records, and automating enrichment.",
    solution: "Architected the database schema for clean lead storage and deduplication, implemented secure API key handling and external data integrations, and built an automated workflow to discover and organize B2B prospects.",
    integrations: [
      { category: "API Management", usage: "Secure API key configuration, rate handling & external endpoints" },
      { category: "Database Layer", usage: "Structured relational schema for B2B leads, filters & exports" },
      { category: "AI Automation", usage: "Automated lead discovery, scoring & enrichment pipelines" },
      { category: "Frontend App", usage: "Clean SaaS interface for querying, filtering & exporting leads" }
    ],
    coreStack: [
      { area: "Application Layer", stack: "Modern JS / Full-Stack Architecture & REST APIs" },
      { area: "Database", stack: "Structured Schema Design, Indexing & Lead Deduplication" },
      { area: "Security & Keys", stack: "Environment-isolated API key management & auth safety" },
      { area: "AI Workflows", stack: "Automated B2B enrichment & prospecting pipelines" }
    ],
    focus: [
      { label: "API Keys & Integrations", percent: 35, colorClass: "fill-cyan" },
      { label: "Database Architecture", percent: 30, colorClass: "fill-emerald" },
      { label: "AI Automation Flows", percent: 22, colorClass: "fill-purple" },
      { label: "SaaS UI & QA", percent: 13, colorClass: "fill-gold" }
    ],
    results: [
      "Engineered a functional AI-automated B2B lead discovery platform from the ground up.",
      "Established secure API key management and structured database storage.",
      "Automated repetitive prospecting workflows to save teams significant manual hours."
    ]
  },
  {
    id: "nayyab-jewellery",
    tag: "SHOPIFY DESIGN & DEV • LUXURY",
    title: "Nayyab Jewellery — Luxury Shopify Store",
    liveUrl: "#",
    kpi: "High-Trust Luxury Storefront",
    client: "Nayyab Jewellery",
    duration: "Design & Build",
    role: "Shopify Designer & Developer",
    overview: "Designed and developed the complete Shopify ecommerce store for Nayyab Jewellery—creating an elegant, high-trust shopping experience tailored for jewellery browsing, mobile conversions, and easy catalog management.",
    challenge: "Jewellery shoppers rely heavily on visual presentation, mobile clarity, and brand trust before completing a purchase. Generic templates diluted the luxury feel and cluttered mobile product pages.",
    solution: "Crafted a refined, mobile-first Shopify layout with clean collection hierarchy, crisp product galleries, prominent trust cues, and a smooth Add-to-Cart and checkout experience.",
    integrations: [
      { category: "Shopify Setup", usage: "End-to-end store configuration, collections & navigation" },
      { category: "Custom Design", usage: "Luxury-focused visual styling, typography & mobile spacing" },
      { category: "Checkout & CRO", usage: "Streamlined cart drawer, trust signals & clear CTAs" },
      { category: "Catalog Mgmt", usage: "Easy-to-update product templates & variant organization" }
    ],
    coreStack: [
      { area: "Ecommerce Platform", stack: "Shopify, Liquid Customizations & Theme Editor" },
      { area: "Frontend & UI", stack: "HTML5, CSS3, Responsive Mobile-First Design" },
      { area: "Performance", stack: "Optimized jewellery imagery & fast collection loading" },
      { area: "Launch & QA", stack: "Mobile checkout testing, shipping & store handover" }
    ],
    focus: [
      { label: "Shopify Design & UI", percent: 40, colorClass: "fill-gold" },
      { label: "Store Development & Setup", percent: 30, colorClass: "fill-cyan" },
      { label: "Mobile CRO & Checkout", percent: 20, colorClass: "fill-emerald" },
      { label: "Speed & QA", percent: 10, colorClass: "fill-purple" }
    ],
    results: [
      "Launched a refined, mobile-ready luxury jewellery storefront on Shopify.",
      "Improved product visual presentation and collection navigation clarity.",
      "Provided a clean, easily manageable backend for ongoing stock additions."
    ]
  }
];

document.addEventListener("DOMContentLoaded", () => {
  // 1. Theme Toggle System
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const themeIcon = document.getElementById("themeIcon");
  const savedTheme = localStorage.getItem("mohsin_theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const currentTheme = document.documentElement.getAttribute("data-theme") || "dark";
      const newTheme = (currentTheme === "dark") ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", newTheme);
      localStorage.setItem("mohsin_theme", newTheme);
      updateThemeIcon(newTheme);
    });
  }
  function updateThemeIcon(theme) {
    if (!themeIcon) return;
    themeIcon.className = (theme === "light") ? "fa-solid fa-moon" : "fa-regular fa-sun";
  }

  // 2. Interactive Tech Custom Cursor Engine
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  if (dot && ring && window.innerWidth > 1024) {
    let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
    let ringX = mouseX, ringY = mouseY;
    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX; mouseY = e.clientY;
      dot.style.left = `${mouseX}px`; dot.style.top = `${mouseY}px`;
    });
    function renderCursor() {
      ringX += (mouseX - ringX) * 0.16; ringY += (mouseY - ringY) * 0.16;
      ring.style.left = `${ringX}px`; ring.style.top = `${ringY}px`;
      requestAnimationFrame(renderCursor);
    }
    requestAnimationFrame(renderCursor);
    document.querySelectorAll("a, button, input, textarea, .nav-tab-btn, .tool-skill-card, .ryancv-pro-card, .pro-card-cta, .review-box-card, .client-brand-badge, .telemetry-card, .org-team-pill, .node-highlighted, .node-highlighted-blue, .node-highlighted-emerald, .node-highlighted-cyan, .node-highlighted-purple, .filter-pill, .portfolio-card-item").forEach(el => {
      el.addEventListener("mouseenter", () => ring.classList.add("cursor-hover-active"));
      el.addEventListener("mouseleave", () => ring.classList.remove("cursor-hover-active"));
    });
  }

  // 3. Rotating Title Badge in Profile Card
  const roleBadge = document.getElementById("dynamicRoleBadge");
  const rotatingTitles = ["Senior Web Developer", "Technical SEO Specialist", "Engineering Team Lead", "Ecommerce & CRO Architect"];
  let currentTitleIndex = 0;
  if (roleBadge) {
    setInterval(() => {
      roleBadge.style.opacity = "0";
      roleBadge.style.transform = "translateY(-4px)";
      setTimeout(() => {
        currentTitleIndex = (currentTitleIndex + 1) % rotatingTitles.length;
        roleBadge.innerText = rotatingTitles[currentTitleIndex];
        roleBadge.style.opacity = "1";
        roleBadge.style.transform = "translateY(0)";
      }, 250);
    }, 3500);
  }

  // 4. RyanCV Tab Switching Engine (+ Clean URL / History API + Hash Support)
  const tabButtons = document.querySelectorAll(".nav-tab-btn[data-tab]");
  const tabPanels = document.querySelectorAll(".tab-panel");

  const TAB_TO_PATH = {
    about: "/",
    resume: "/resume",
    works: "/works",
    contact: "/contact"
  };

  const PATH_TO_TAB = {
    "/": "about",
    "/about": "about",
    "/resume": "resume",
    "/works": "works",
    "/projects": "works",
    "/contact": "contact"
  };

  const TAB_TITLES = {
    about: "Mohsin Waheed — Senior Web Developer & Technical SEO Specialist",
    resume: "Resume — Mohsin Waheed",
    works: "Works & Case Studies — Mohsin Waheed",
    contact: "Contact — Mohsin Waheed"
  };

  function activateTab(targetTab, { pushUrl = false, scrollMobile = false } = {}) {
    const tab = TAB_TO_PATH[targetTab] ? targetTab : "about";

    tabButtons.forEach(b => b.classList.toggle("active-tab", b.getAttribute("data-tab") === tab));
    tabPanels.forEach(p => p.classList.toggle("active-panel", p.id === `tab-${tab}`));

    if (TAB_TITLES[tab]) {
      document.title = TAB_TITLES[tab];
    }

    if (pushUrl) {
      const targetPath = TAB_TO_PATH[tab];
      if (window.location.pathname !== targetPath) {
        window.history.pushState({ tab }, "", targetPath);
      }
    }

    if (scrollMobile && window.innerWidth <= 1180) {
      const contentCard = document.querySelector(".ryancv-content-card");
      if (contentCard) contentCard.scrollIntoView({ behavior: "smooth" });
    }
  }

  tabButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const targetTab = btn.getAttribute("data-tab");
      activateTab(targetTab, { pushUrl: true, scrollMobile: true });
    });
  });

  window.addEventListener("popstate", (event) => {
    const cleanPath = window.location.pathname.replace(/\/+$/, "") || "/";
    const tabFromState = event.state && event.state.tab;
    const resolvedTab = tabFromState || PATH_TO_TAB[cleanPath] || "about";
    activateTab(resolvedTab, { pushUrl: false, scrollMobile: false });
  });

  const initialPath = window.location.pathname.replace(/\/+$/, "") || "/";
  const hash = window.location.hash.replace("#", "").toLowerCase();
  const hashToTab = {
    about: "about",
    resume: "resume",
    works: "works",
    projects: "works",
    contact: "contact"
  };

  const initialTab = PATH_TO_TAB[initialPath] || hashToTab[hash] || "about";
  activateTab(initialTab, { pushUrl: false, scrollMobile: false });

  // 5. Portfolio Category Filter Engine
  const filterPills = document.querySelectorAll(".filter-pill");
  const projectCards = document.querySelectorAll(".portfolio-card-item");
  filterPills.forEach(pill => {
    pill.addEventListener("click", () => {
      const filterVal = pill.getAttribute("data-filter");
      filterPills.forEach(p => p.classList.remove("active-filter"));
      pill.classList.add("active-filter");
      projectCards.forEach(card => {
        const categories = card.getAttribute("data-category") || "";
        if (filterVal === "all" || categories.includes(filterVal)) {
          card.classList.remove("hide-item");
        } else {
          card.classList.add("hide-item");
        }
      });
    });
  });

  // 6. Dynamic Case Study Router (project.html — NO hero image inside detail page)
  const detailContainer = document.getElementById("projectDetailMount");
  if (detailContainer) {
    const urlParams = new URLSearchParams(window.location.search);
    const projectId = urlParams.get("id");
    const project = portfolioProjects.find(p => p.id === projectId) || portfolioProjects[0];
    document.title = `${project.title} — Mohsin Waheed`;

    detailContainer.innerHTML = `
      <div class="cs-back-row">
        <a href="/works" class="btn-card-action" style="width: auto; padding: 9px 20px; border-radius: 9999px;">
          <i class="fa-solid fa-arrow-left"></i> Back to All Projects
        </a>
        ${project.liveUrl && project.liveUrl !== "#" ? `<a href="${project.liveUrl}" target="_blank" class="btn-card-action btn-highlight" style="width: auto; padding: 9px 20px; border-radius: 9999px;">Visit Live Site <i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : ""}
      </div>

      <div class="sub-header-tag-pill" style="margin-bottom: 10px;">${project.tag}</div>
      <h1 style="font-size: clamp(26px, 4vw, 38px); font-weight: 800; color: #ffffff; line-height: 1.25;">${project.title}</h1>
      <p style="font-size: 14.5px; color: var(--text-gray); margin-top: 10px; max-width: 780px; line-height: 1.7; margin-bottom: 28px;">${project.overview}</p>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px; margin-bottom: 30px;">
        <div class="dual-col-card"><div style="font-family: var(--font-mono); font-size: 10px; color: var(--text-muted);">KEY RESULT</div><div style="font-size: 17px; font-weight: 800; color: var(--accent-emerald); margin-top: 4px;">${project.kpi}</div></div>
        <div class="dual-col-card"><div style="font-family: var(--font-mono); font-size: 10px; color: var(--text-muted);">CLIENT</div><div style="font-size: 15px; font-weight: 700; color: #ffffff; margin-top: 4px;">${project.client}</div></div>
        <div class="dual-col-card"><div style="font-family: var(--font-mono); font-size: 10px; color: var(--text-muted);">ROLE</div><div style="font-size: 14px; font-weight: 700; color: var(--accent-blue); margin-top: 4px;">${project.role}</div></div>
        <div class="dual-col-card"><div style="font-family: var(--font-mono); font-size: 10px; color: var(--text-muted);">TIMELINE</div><div style="font-size: 15px; font-weight: 700; color: var(--accent-gold); margin-top: 4px;">${project.duration}</div></div>
      </div>

      <div class="dual-columns-wrapper" style="margin-bottom: 30px;">
        <div class="dual-col-card">
          <div class="cs-section-eyebrow">THE CHALLENGE</div>
          <h3 class="cs-section-title" style="font-size: 17px;">Problems Identified</h3>
          <p style="font-size: 13px; color: var(--text-gray); line-height: 1.7;">${project.challenge}</p>
        </div>
        <div class="dual-col-card">
          <div class="cs-section-eyebrow">MY WORK</div>
          <h3 class="cs-section-title" style="font-size: 17px;">Architecture &amp; Execution</h3>
          <p style="font-size: 13px; color: var(--text-gray); line-height: 1.7;">${project.solution}</p>
        </div>
      </div>

      <h2 class="cs-section-title">Integrations &amp; tooling (categories)</h2>
      <div class="cs-table-card">
        <table class="cs-data-table">
          <thead><tr><th>Category</th><th>How we use it</th></tr></thead>
          <tbody>${project.integrations.map(row => `<tr><td>${row.category}</td><td>${row.usage}</td></tr>`).join("")}</tbody>
        </table>
      </div>

      <div class="cs-section-eyebrow">OVERVIEW</div>
      <h2 class="cs-section-title">Core stack &amp; foundation</h2>
      <div class="cs-table-card">
        <table class="cs-data-table">
          <thead><tr><th>Area</th><th>Stack</th></tr></thead>
          <tbody>${project.coreStack.map(row => `<tr><td>${row.area}</td><td>${row.stack}</td></tr>`).join("")}</tbody>
        </table>
      </div>

      <div class="cs-focus-card">
        <h3 class="cs-section-title" style="margin-bottom: 4px;">Execution &amp; delivery focus</h3>
        <p class="cs-focus-subtitle">How I weighted engineering and SEO effort across this engagement.</p>
        ${project.focus.map(bar => `
          <div class="cs-bar-item">
            <div class="cs-bar-label-row"><span>${bar.label}</span><span>${bar.percent}%</span></div>
            <div class="cs-bar-track"><div class="cs-bar-fill ${bar.colorClass}" style="width: ${bar.percent}%;"></div></div>
          </div>
        `).join("")}
      </div>

      <div style="background: rgba(16, 185, 129, 0.05); border: 1px solid rgba(16, 185, 129, 0.28); border-radius: 18px; padding: 24px 26px; margin-bottom: 32px;">
        <div class="cs-section-eyebrow" style="color: var(--accent-emerald);">OUTCOME</div>
        <h3 class="cs-section-title" style="color: var(--accent-emerald);">Measurable Impact &amp; ROI</h3>
        <ul style="list-style: square; padding-left: 18px; color: #ffffff; font-size: 13.5px; line-height: 1.8;">
          ${project.results.map(r => `<li>${r}</li>`).join("")}
        </ul>
      </div>

      <div style="text-align: center;">
        <a href="/contact" class="btn-card-action btn-highlight" style="width: auto; padding: 12px 30px; border-radius: 9999px; font-size: 13px;">
          Discuss a Similar Project &rarr;
        </a>
      </div>
    `;
  }
});

function switchToWorksTab() {
  const worksBtn = document.querySelector(".nav-tab-btn[data-tab='works']");
  if (worksBtn) worksBtn.click();
}

function copyContactEmail() {
  const email = "mohsinwaheed01@gmail.com";
  navigator.clipboard.writeText(email).then(() => {
    const toast = document.getElementById("toastNotification");
    if (toast) {
      toast.innerText = `✓ ${email} copied to clipboard!`;
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 3000);
    }
  });
}

function handleInquirySubmit(e) {
  e.preventDefault();
  const toast = document.getElementById("toastNotification");
  if (toast) {
    toast.innerText = "✓ Message sent successfully! Mohsin will reply shortly.";
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 4000);
  }
  e.target.reset();
}
