// ============================================================
// data.js — All stack recommendation data
// No frameworks, no imports. Just a plain JS object.
// ============================================================

const STACKS = {

  // ─────────────────────────────────────────────────────────
  // FINTECH — Idea / Solo / Zero budget
  // ─────────────────────────────────────────────────────────
  fintech_idea: {
    title: "RuPay-Ready Lean Fintech MVP",
    subtitle: "Zero-cost stack optimised for RBI compliance from day one. Built for a solo founder hacking a fintech idea in India.",

    realStartup: {
      name: "Setu (PhonePe subsidiary)",
      desc: "Setu API platform started as a 3-person team using Python + FastAPI + PostgreSQL on minimal AWS Free Tier. Their public GitHub repos and engineering blog confirm a deliberate 'boring stack' philosophy — avoiding microservices until Series A.",
      link: "https://setu.co/blog",
      observation: "FastAPI + PostgreSQL let 2 engineers serve 50+ bank integrations without infra overhead."
    },

    stack: {
      hosting:  { label: "☁ Hosting",  tool: "Railway (Free Tier)",                  reason: "Railway offers 500 free compute hours/mo with auto-deploy from GitHub. No credit card needed. Better DX than Heroku for Indian founders.",                                                    cost: "₹0 / mo (free tier)",                    contrarian: false },
      frontend: { label: "🖥 Frontend", tool: "Vanilla HTML / CSS / JS + Vite",       reason: "No React overhead for MVP dashboard. Vite builds in under 500ms. RBI-compliant fintech UIs are simple forms — React adds 200KB bundle for zero gain at this stage.",                        cost: "₹0 / mo",                                 contrarian: false },
      backend:  { label: "⚙ Backend",  tool: "FastAPI (Python)",                      reason: "Async-native, auto-generates OpenAPI docs (mandatory for RBI sandbox submissions). Python ecosystem has best-in-class fintech libraries (Plaid, Setu SDK, NPCI adapters).",               cost: "₹0 / mo (on Railway free)",               contrarian: false },
      database: { label: "🗄 Database", tool: "Supabase Free (PostgreSQL)",            reason: "PostgreSQL with row-level security, built-in auth, and realtime. 500 MB storage free. Projects pause after 7 days of inactivity — acceptable for MVP validation.",                          cost: "₹0 → ₹2,100/mo (Pro)",                   contrarian: false },
      auth:     { label: "🔐 Auth",     tool: "Supabase Auth (built-in)",             reason: "TOTP 2FA included free. OTP via email costs ₹0. For fintech MVP, email OTP is sufficient. Aadhaar-based KYC and DigiLocker verification come post-PMF.",                                   cost: "₹0 / mo",                                 contrarian: false },
      payments: { label: "💸 Payments", tool: "Cashfree Payments (not Razorpay)",      reason: "Cashfree activates accounts in 24 hours without requiring a live website. Razorpay demands a live, working site before activation — impossible for pre-launch MVPs. UPI QR free; cards at 1.75% + GST.", cost: "₹0 setup + 1.75% per txn", contrarian: true, contrarianNote: "Against the default wisdom of choosing Razorpay. Cashfree activates faster for new Indian startups and has lower MDR on standard domestic payments. Source: cashfree.com/payment-gateway-charges/" }
    },

    india: {
      tool: "UPI via NPCI Developer Sandbox",
      desc: "NPCI's UPI Sandbox (developer.npci.org.in) lets you test UPI collect and pay flows without a banking partner. Cashfree bridges to production via their Instant Settlements API. Government mandate: UPI bank-to-bank MDR = ₹0. You only pay Cashfree's platform fee (cards 1.75%; UPI infra ~₹0.50–₹1/txn).",
      link: "https://developer.npci.org.in/product/upi-deeplinks"
    },

    costs: [
      { item: "Railway (hosting)",       desc: "500 compute-hours/mo, free",      inr: "₹0" },
      { item: "Supabase (DB + Auth)",    desc: "500 MB PostgreSQL, free tier",    inr: "₹0" },
      { item: "Cashfree (payments)",     desc: "No setup fee, pay per transaction", inr: "₹0 base" },
      { item: "Cloudflare (CDN + DNS)",  desc: "Free plan, unlimited bandwidth",  inr: "₹0" },
      { item: "Domain (.in, GoDaddy)",   desc: "Year 1 registration",             inr: "~₹400/yr" }
    ],
    totalRange: "₹0 – ₹2,000 / mo",

    redflag: {
      title: "RBI Payment Aggregator Licence Trap",
      desc: "If you aggregate payments (collecting money on behalf of merchants and settling to them), you need an RBI Payment Aggregator licence — minimum ₹25L paid-up capital + CISA audit + RBI approval. Without it, you cannot legally collect and settle third-party funds. Most fintech MVPs unknowingly operate as unlicensed PAs. Use Razorpay or Cashfree as the licenced PA (they hold the licence) and position yourself as a technology facilitator only. Validate your model with a FEMA/fintech-specialised CA before you write a single line of payment code."
    },

    sources: [
      { text: "Setu Engineering Blog — confirms FastAPI + PostgreSQL for API-first fintech at seed stage",         url: "https://setu.co/blog" },
      { text: "Cashfree pricing page — 1.75% + GST, 24-hour activation, no live-site requirement",               url: "https://www.cashfree.com/payment-gateway-charges/" },
      { text: "NPCI UPI Developer Sandbox — official docs for UPI testing without a banking partner",            url: "https://developer.npci.org.in/product/upi-deeplinks" },
      { text: "Supabase pricing — Free tier: 500 MB DB, 50K MAU, pauses after 7 days inactivity",               url: "https://supabase.com/pricing" }
    ]
  },

  // ─────────────────────────────────────────────────────────
  // FINTECH — Growth / Series A
  // ─────────────────────────────────────────────────────────
  fintech_growth: {
    title: "Production Fintech Stack — Growth Phase",
    subtitle: "Razorpay's own learnings applied. PostgreSQL at centre, Go for compliance-critical paths. The stack Razorpay ran from Seed to Series A.",

    realStartup: {
      name: "Razorpay (Seed → Series A, 2015–2018)",
      desc: "Razorpay's engineering blog and CTO talk (CTOTalk, Medium 2021) confirm they started with a PHP monolith, then moved Go + Python microservices + PostgreSQL. At Series A (~15 engineers), they ran the monolith on AWS EC2 Mumbai with RDS PostgreSQL. The microservices split happened only at Series B.",
      link: "https://razorpay.com/blog/data-classification-real-time-highway/",
      observation: "Razorpay's monolith scaled to ₹1,000 Cr+ GMV before needing microservices — confirmed in their engineering blog."
    },

    stack: {
      hosting:  { label: "☁ Hosting",  tool: "AWS EC2 Mumbai (ap-south-1) — m5.large", reason: "RBI mandates data residency in India for payment companies. Mumbai region is 15–20% pricier than US-East but non-negotiable. m5.large (2 vCPU, 8 GB RAM) handles ~500 concurrent users comfortably.",                                                  cost: "~₹7,200/mo on-demand; ₹4,500/mo 1-yr reserved", contrarian: false },
      frontend: { label: "🖥 Frontend", tool: "Next.js (React) on Vercel",              reason: "SSR critical for dashboard SEO and fast initial load. Vercel free tier covers ≤100 GB bandwidth, then ~₹1,700/mo for Pro. Next.js is used by Cred, Groww, and most serious Indian fintechs.",                                                         cost: "₹0 – ₹1,700/mo",                               contrarian: false },
      backend:  { label: "⚙ Backend",  tool: "Go (Golang) — Gin / Echo framework",     reason: "Razorpay, Zepto, and Juspay all use Go for high-throughput payment paths. 10× less memory than Node.js at the same concurrency. Critical for PCI-DSS compliant transaction processing where every millisecond of latency costs revenue.",       cost: "Labour cost; infra same as hosting",              contrarian: false },
      database: { label: "🗄 Database", tool: "AWS RDS PostgreSQL (db.t3.medium)",      reason: "ACID compliance is non-negotiable for fintech. Razorpay confirmed PostgreSQL until their microservices split. RDS gives managed backups and Multi-AZ for high availability. t3.medium in Mumbai costs ~₹4,100/mo.",                                cost: "~₹4,100/mo (₹8,200 for Multi-AZ)",              contrarian: false },
      auth:     { label: "🔐 Auth",     tool: "Auth0 or AWS Cognito + TOTP",            reason: "SEBI and RBI mandate 2FA for financial products. Auth0 is free to 7,000 MAU. Cognito is cheaper at scale (free to 50K MAU, then ₹0.38/MAU). Both include SOC2 audit trail, required for banking BD.",                                          cost: "Free to 7K MAU (Auth0); ₹0.38/MAU (Cognito)",   contrarian: false },
      payments: { label: "💸 Payments", tool: "Razorpay Production",                    reason: "Razorpay handles PCI-DSS, RBI tokenisation mandates (CoFT), e-NACH mandates, and all NPCI integrations. Standard plan: 2% + 18% GST on cards/netbanking; UPI platform fee ~₹0.50–₹2/txn.",                                                   cost: "2% + GST per successful transaction",             contrarian: false }
    },

    india: {
      tool: "e-NACH + UPI AutoPay via Razorpay Subscriptions",
      desc: "For subscription billing in India, e-NACH (Electronic National Automated Clearing House) via Razorpay Subscriptions enables auto-debit mandates from bank accounts. Unlike credit card subscriptions, e-NACH works for the 70% of Indians without credit cards. Setup via RazorpayX dashboard; NPCI mandate registration is automatic. UPI AutoPay handles amounts up to ₹1L/month.",
      link: "https://razorpay.com/docs/payments/recurring-payments/upi/"
    },

    costs: [
      { item: "AWS EC2 m5.large (Mumbai)",    desc: "1-year reserved instance",        inr: "~₹4,500/mo" },
      { item: "AWS RDS PostgreSQL t3.medium", desc: "Single-AZ, 100 GB storage",       inr: "~₹4,100/mo" },
      { item: "Vercel Pro (Next.js)",         desc: "100 GB bandwidth included",        inr: "~₹1,700/mo" },
      { item: "ElastiCache Redis t3.micro",   desc: "Session cache + rate limiting",    inr: "~₹1,200/mo" },
      { item: "CloudWatch + SES",             desc: "Monitoring + transactional email", inr: "~₹800/mo"   },
      { item: "Razorpay (per txn example)",   desc: "₹500 avg × 2% × 5K txns/mo",     inr: "~₹5,000+/mo" }
    ],
    totalRange: "₹12,000 – ₹25,000 / mo (infra, excl. txn fees)",

    redflag: {
      title: "RBI IT Framework Audit Requirement",
      desc: "RBI's IT Framework for the BFSI Sector mandates annual IT audits, VAPT (Vulnerability Assessment & Penetration Testing) by CERT-In empanelled firms, and Business Continuity Plans for any entity holding customer financial data. A proper CERT-In VAPT + IS audit costs ₹2–8L. Many growth-stage fintechs discover this only when applying for a banking correspondent licence or during Series B due diligence. Budget for this in Year 2, not Year 3."
    },

    sources: [
      { text: "Razorpay data engineering blog — confirms PostgreSQL + microservices journey",                       url: "https://razorpay.com/blog/data-classification-real-time-highway/" },
      { text: "Razorpay pricing — 2% + 18% GST on domestic transactions, confirmed",                               url: "https://razorpay.com/blog/razorpay-payment-gateway-pricing-explained/" },
      { text: "AWS Mumbai pricing — t3.medium ₹2,780/mo, m5.large ~₹7,200/mo on-demand",                          url: "https://rajeshrnair.com/blog/business/business-strategy/cloud-migration-cost-india-aws-azure-guide" },
      { text: "Razorpay UPI Subscriptions docs — e-NACH and UPI AutoPay official integration guide",               url: "https://razorpay.com/docs/payments/recurring-payments/upi/" }
    ]
  },

  // ─────────────────────────────────────────────────────────
  // HEALTHTECH
  // ─────────────────────────────────────────────────────────
  healthtech: {
    title: "ABDM-Compliant Healthtech MVP",
    subtitle: "DPDPA 2023 + NHA regulations shape every technology choice here. Django for rapid iteration; PostgreSQL for structured health records; ABDM at the core.",

    realStartup: {
      name: "Practo (early stack, 2008–2016)",
      desc: "Practo's StackShare profile (stackshare.io/practo) confirms Python, JavaScript, and Node.js as core languages. Engineering job postings from 2020–2022 consistently list Django + PostgreSQL + Redis + AWS as the primary backend stack. Practo serves 100 M+ users on this foundation without a major rewrite.",
      link: "https://stackshare.io/practo/practo",
      observation: "Practo proved Django + PostgreSQL can scale a healthcare platform to 100 M users without rewriting the core."
    },

    stack: {
      hosting:  { label: "☁ Hosting",  tool: "AWS Mumbai (ap-south-1) — t3.medium",        reason: "DPDPA 2023 and NHA mandate that health data of Indian citizens must not leave India without explicit consent. AWS Mumbai is the only Big-3 public cloud region fully inside India. t3.medium (2 vCPU, 4 GB RAM) sufficient for MVP with up to ~5K active patients.",                          cost: "~₹2,780/mo on-demand; ₹1,800/mo 1-yr reserved", contrarian: false },
      frontend: { label: "🖥 Frontend", tool: "React + TypeScript (Vite)",                   reason: "Healthtech UIs involve complex appointment flows, FHIR data rendering, and multi-step forms. React's ecosystem (React Hook Form, date-pickers) handles this well. Vite gives sub-second HMR for dev speed. Skip Next.js SSR overhead at MVP — SEO matters less than product.",         cost: "S3 + CloudFront: ~₹200–₹500/mo",                contrarian: false },
      backend:  { label: "⚙ Backend",  tool: "Django + Django REST Framework (Python)",     reason: "Practo, 1mg, and PharmEasy all use Python/Django. Django's built-in admin is invaluable for doctor/patient data ops without building an internal tool. DRF handles FHIR R4 JSON serialisation cleanly. 'Batteries included' = faster MVP.",                                          cost: "Included in hosting above",                      contrarian: false },
      database: { label: "🗄 Database", tool: "AWS RDS PostgreSQL + S3 (medical records)",  reason: "DPDPA 2023 classifies health data as 'sensitive personal data'. PostgreSQL column-level encryption + RDS encryption at rest covers this. FHIR JSON stored in JSONB columns. Medical images and documents go to S3 with SSE-S3 (server-side encryption). Both are AWS Mumbai.",         cost: "RDS t3.small: ~₹2,100/mo | S3: ~₹200/mo",       contrarian: false },
      auth:     { label: "🔐 Auth",     tool: "ABHA (Health ID) via NHA + AWS Cognito",     reason: "For ABDM-linked apps, ABHA login is the correct identity layer — it ties to a patient's entire health record history. Cognito provides JWT-based app-layer auth on top. ABHA sandbox registration via NHA is free.",                                                                  cost: "Cognito: free to 50K MAU",                       contrarian: false },
      payments: { label: "💸 Payments", tool: "Razorpay (Healthcare merchant category)",     reason: "Healthcare has a specific Razorpay merchant category with raised limits for teleconsultation billing. UPI AutoPay for subscription wellness plans. Practo's use of Razorpay is confirmed in engineering job postings (2022).",                                                      cost: "2% + GST per transaction",                       contrarian: false }
    },

    india: {
      tool: "ABDM — Ayushman Bharat Digital Mission (NHA APIs)",
      desc: "ABDM is India's national health data backbone. Integration enables: (1) ABHA Health ID creation and login, (2) PHR (Personal Health Record) sharing via HIU/HIP FHIR flows, (3) Health Facility Registry lookup. NHA provides a free sandbox at sandbox.abdm.gov.in. Production requires NHA registration (free for health facilities; nominal fee for tech companies). FHIR R4 compliance is mandatory for all ABDM integrations.",
      link: "https://abdm.gov.in/abdm"
    },

    costs: [
      { item: "AWS EC2 t3.medium (Mumbai)",    desc: "App + Django server",                  inr: "~₹2,780/mo" },
      { item: "AWS RDS PostgreSQL t3.small",   desc: "Encrypted at rest, 50 GB",             inr: "~₹2,100/mo" },
      { item: "AWS S3 + encryption (Mumbai)",  desc: "Medical images/documents, 100 GB",     inr: "~₹250/mo"   },
      { item: "AWS Cognito",                   desc: "First 50K MAU free",                   inr: "₹0–₹400/mo" },
      { item: "CloudFront CDN",                desc: "React app delivery",                    inr: "~₹200/mo"   },
      { item: "SES (email notifications)",     desc: "10K emails free/mo then ~₹0.07/email", inr: "₹0–₹200/mo" }
    ],
    totalRange: "₹5,000 – ₹15,000 / mo",

    redflag: {
      title: "DPDPA + Telemedicine Rules — Double Compliance Trap",
      desc: "Healthtech faces a dual compliance wall: (1) DPDPA 2023 mandates Data Protection Impact Assessments for sensitive health data + consent manager integration — non-trivial engineering; (2) MoHFW's Telemedicine Practice Guidelines (2020) restrict clinical advice to Registered Medical Practitioners (RMPs) only. If your platform includes any symptom checker, diagnosis tool, or drug recommendation without a licensed doctor in the loop, you face potential IPC and Telemedicine Act violations. Many healthtech MVPs skip this and hit a wall during investor due diligence at Series A."
    },

    sources: [
      { text: "Practo StackShare profile — Python, Node.js, PostgreSQL stack confirmed",                      url: "https://stackshare.io/practo/practo" },
      { text: "DPDPA 2023 — MeitY data localisation provisions for sensitive personal data",                  url: "https://www.meity.gov.in/data-protection-framework" },
      { text: "AWS Mumbai pricing — RDS t3.small ~₹2,100/mo, EC2 t3.medium ~₹2,780/mo on-demand",           url: "https://rajeshrnair.com/blog/business/business-strategy/cloud-migration-cost-india-aws-azure-guide" }
    ]
  },

  // ─────────────────────────────────────────────────────────
  // E-COMMERCE
  // ─────────────────────────────────────────────────────────
  ecommerce: {
    title: "Quick Commerce / D2C Growth Stack",
    subtitle: "Zepto's actual architecture at their Series A phase. MongoDB for catalogue, PostgreSQL for orders — a dual-DB split that cut latency 40%.",

    realStartup: {
      name: "Zepto (Series A, 2022)",
      desc: "MongoDB's official case study documents Zepto's migration from a PostgreSQL monolith to MongoDB Atlas for catalogue/inventory. An AWS case study (March 2023) confirms ECS + EC2 + RDS PostgreSQL (transactional) + DynamoDB (real-time inventory). React Native confirmed in a former Zepto engineer's Medium post (January 2023).",
      link: "https://www.mongodb.com/company/blog/innovation/commerce-scale-zepto-reduces-latency-by-40-percent-mongodb",
      observation: "Zepto reduced API latency 40% by moving catalogue from PostgreSQL to MongoDB Atlas — sourced directly from MongoDB's case study page."
    },

    stack: {
      hosting:  { label: "☁ Hosting",  tool: "AWS ECS Fargate + EC2 Auto Scaling (Mumbai)", reason: "Zepto's AWS case study explicitly lists ECS for container orchestration and EC2 Spot for cost savings. ECS Fargate removes server management; spot instances cut batch workload costs 60–70%. Mumbai region mandatory for INR settlement APIs and logistics integrations.",   cost: "~₹15,000–₹35,000/mo (mixed on-demand + spot)", contrarian: false },
      frontend: { label: "🖥 Frontend", tool: "React Native (app) + Next.js (web/PWA)",      reason: "React Native confirmed in Zepto engineer posts — one codebase for iOS + Android means 40% faster feature velocity for small product teams. Next.js for web checkout because SSR drives SEO on product pages. Web-only D2C? Next.js alone suffices.",                     cost: "Vercel Pro: ~₹1,700/mo",                        contrarian: false },
      backend:  { label: "⚙ Backend",  tool: "Node.js (Express / Fastify) + Python (ML)",   reason: "Node.js is the standard for Indian e-commerce API gateways — Flipkart, Myntra, and Meesho all use Node in their API layer. Python handles demand forecasting and catalogue enrichment. Orders processed via SQS event queue for reliability.",                         cost: "Included in ECS costs",                         contrarian: false },
      database: { label: "🗄 Database", tool: "MongoDB Atlas + RDS PostgreSQL — Hybrid",     reason: "Exactly what Zepto uses per the MongoDB case study. MongoDB for flexible product catalogue (SKU variants, category-specific attributes). PostgreSQL for orders/payments (ACID required). Unconventional but validated by Zepto's 40% latency improvement.",              cost: "Atlas M10: ~₹7,000/mo | RDS: ~₹4,100/mo",       contrarian: true,  contrarianNote: "Against the 'use one database' rule. Zepto's MongoDB case study shows 40% latency reduction by separating catalogue (NoSQL) from transactions (SQL). Source: mongodb.com/company/blog" },
      auth:     { label: "🔐 Auth",     tool: "Firebase Phone Auth (Google)",                 reason: "Firebase Phone OTP handles India's OTP-first onboarding at zero setup cost. Google's infrastructure handles TRAI DLT registration complexity. Industry standard — Meesho and ShareChat both use Firebase Auth. Free to 50K MAU.",                                      cost: "Free to 50K MAU; ₹0.31/SMS after 10K/mo",      contrarian: false },
      payments: { label: "💸 Payments", tool: "Razorpay + PhonePe Business (UPI primary)",   reason: "UPI Intent + UPI Collect via Razorpay handles 60%+ of Indian e-commerce transactions. Razorpay Magic Checkout reduces checkout steps by 50% (Razorpay's own published data). PhonePe Business API as secondary rail for UPI-heavy audiences.",                      cost: "2% + GST on cards; ~₹0–₹2/UPI txn via gateway",  contrarian: false }
    },

    india: {
      tool: "ONDC — Open Network for Digital Commerce",
      desc: "ONDC is the Government of India's open e-commerce protocol. Paytm Mall, Meesho, and PhonePe are already live on it. Integration lets your D2C brand appear on all ONDC-enabled buyer apps — similar to how UPI enabled payment interoperability. The ONDC buyer network grew 40% MoM through 2024. For catalogue-heavy businesses, ONDC provides access to crores of buyers without individual marketplace agreements. Technical spec at docs.ondc.org; integration takes 2–4 weeks of engineering effort.",
      link: "https://docs.ondc.org/docs/"
    },

    costs: [
      { item: "AWS ECS Fargate (4 tasks, 1 vCPU / 2 GB)", desc: "Auto-scales to 20 on demand spikes", inr: "~₹12,000/mo" },
      { item: "MongoDB Atlas M10 (Mumbai)",                 desc: "10 GB RAM, 40 GB storage",           inr: "~₹7,000/mo"  },
      { item: "AWS RDS PostgreSQL t3.medium",              desc: "Orders/payments ACID DB",             inr: "~₹4,100/mo"  },
      { item: "ElastiCache Redis",                          desc: "Cart, sessions, inventory locks",     inr: "~₹1,500/mo"  },
      { item: "CloudFront + S3",                            desc: "Product images CDN (100 GB)",         inr: "~₹800/mo"    },
      { item: "Vercel Pro (Next.js storefront)",            desc: "100 GB bandwidth included",           inr: "~₹1,700/mo"  }
    ],
    totalRange: "₹27,000 – ₹60,000 / mo (infra only)",

    redflag: {
      title: "GST e-Invoicing + TCS on Marketplace GMV",
      desc: "If your platform allows third-party sellers (marketplace model), you are liable for Tax Collected at Source (TCS) of 1% under GST Section 52 on every sale — you must collect the 1% from sellers and deposit it with the government monthly. This is a system-level requirement, not optional accounting. Additionally, GST e-invoicing via IRP is mandatory once GMV exceeds ₹5 Cr/year. Missing e-invoicing triggers GST notices. Budget ₹50K–₹1.5L for a GST-compliant billing and TCS deduction system before crossing ₹5 Cr GMV."
    },

    sources: [
      { text: "MongoDB case study — Zepto's migration to Atlas, 40% latency reduction documented",              url: "https://www.mongodb.com/company/blog/innovation/commerce-scale-zepto-reduces-latency-by-40-percent-mongodb" },
      { text: "Zepto TechXPress blog — ECS, Prometheus, Grafana Mimir observability confirmed",                url: "https://blog.zeptonow.com" },
      { text: "ONDC developer docs — open protocol specification for e-commerce integration",                  url: "https://docs.ondc.org/docs/" },
      { text: "AWS Mumbai pricing calculator — ECS Fargate, EC2, RDS current rates",                          url: "https://calculator.aws/" }
    ]
  },

  // ─────────────────────────────────────────────────────────
  // B2B SAAS
  // ─────────────────────────────────────────────────────────
  saas: {
    title: "B2B SaaS on Serverless — India-First",
    subtitle: "Contrarian choice: Vercel + Supabase instead of full AWS. A 3-engineer team ships faster. Chargebee — an Indian company — proved this approach reaches $1M ARR.",

    realStartup: {
      name: "Chargebee (Chennai, early-stage 2011–2015)",
      desc: "Chargebee started as a 3-person team in Chennai using Ruby on Rails + MySQL on a single DigitalOcean droplet. Founder interviews and YC alumni resources document that they reached $1M ARR on a monolith before refactoring. Their engineering blog explicitly credits 'boring infrastructure' with letting the product team focus on customer problems.",
      link: "https://www.chargebee.com/blog/",
      observation: "Chargebee hit $1M ARR with a Rails monolith + one database — simplicity over architecture won at MVP stage."
    },

    stack: {
      hosting:  { label: "☁ Hosting",  tool: "Vercel (serverless) + Railway (workers)",  reason: "Most Indian B2B SaaS founders default to EC2 and immediately spend 30% of eng time on DevOps. Vercel serverless functions auto-scale, have near-zero cold-starts on Pro, and cost ~₹1,700/mo flat. Railway handles background workers and cron jobs. Combined this beats EC2 management for a team under 10.",       cost: "Vercel Pro: ~₹1,700/mo | Railway: ~₹800/mo",  contrarian: true,  contrarianNote: "Goes against 'AWS is the safe default' wisdom. For B2B SaaS MVPs with 3–8 engineers, Vercel + Railway eliminates DevOps overhead. Chargebee's founder interviews confirm 'boring infrastructure lets the product team focus on customers.'" },
      frontend: { label: "🖥 Frontend", tool: "Next.js 14 (App Router) + Tailwind CSS",   reason: "App Router with React Server Components enables faster dashboard loads without full SPA overhead. Tailwind CSS pairs with Shadcn/ui for professional B2B UI without a dedicated designer. Standard for Indian SaaS companies (Leadsquared, Freshworks frontends).",                                              cost: "Included in Vercel above",                      contrarian: false },
      backend:  { label: "⚙ Backend",  tool: "Next.js API Routes + tRPC",                reason: "tRPC eliminates REST boilerplate entirely — types shared between frontend and backend. At 3–8 engineer team size, this removes an entire class of API contract bugs. Used by ~30% of YC 2024 batch companies. Deploy on Vercel edge; no separate backend server to manage.",                                    cost: "Same Vercel hosting",                           contrarian: false },
      database: { label: "🗄 Database", tool: "Supabase Pro (PostgreSQL)",                reason: "Supabase Pro at $25/mo (~₹2,100) gives 8 GB DB, 100 GB storage, 100K MAU, daily backups, no project pausing. Row-Level Security handles multi-tenant data isolation out of the box — critical for B2B SaaS. Postgres extensions (pg_trgm for full-text search) reduce tool sprawl.",                         cost: "~₹2,100/mo",                                   contrarian: false },
      auth:     { label: "🔐 Auth",     tool: "Clerk (Auth + org management)",            reason: "B2B SaaS needs SSO for enterprise customers. Clerk handles Google OAuth, Microsoft SSO, magic links, and organisation/team management in one SDK. Free to 10K MAU, then $25/mo. Cheaper and faster than building auth in-house, especially for multi-tenant scenarios.",                                      cost: "Free to 10K MAU; ~₹2,100/mo after",            contrarian: false },
      payments: { label: "💸 Payments", tool: "Razorpay + Chargebee (subscription billing)", reason: "B2B SaaS needs subscription management, not just a payment gateway. Chargebee (built in India) handles seat-based pricing, plan upgrades, proration, dunning, and GST invoicing automatically. Razorpay as the payment gateway underneath. Chargebee costs 0.6% of revenue after free tier.",         cost: "Razorpay 2% + GST | Chargebee 0.6% of revenue", contrarian: false }
    },

    india: {
      tool: "GST API via Masters India / Karza",
      desc: "Every B2B SaaS selling to Indian SMBs must issue GST-compliant invoices. Masters India GST API (mastersindia.co) validates GSTIN, auto-populates company name and address, and sends invoices to the IRP e-invoicing portal — roughly ₹2/API call. Karza provides enterprise-grade GSTIN verification + compliance scores. Without this integration, Indian B2B customers face GST input-credit rejection — a hard blocker to enterprise sales cycles.",
      link: "https://www.mastersindia.co/api-products/"
    },

    costs: [
      { item: "Vercel Pro (frontend + API)",    desc: "Serverless functions, auto-scale",      inr: "~₹1,700/mo" },
      { item: "Railway (background workers)",   desc: "Cron jobs, webhooks, queues",            inr: "~₹800/mo"   },
      { item: "Supabase Pro",                   desc: "PostgreSQL + Auth + Storage",            inr: "~₹2,100/mo" },
      { item: "Clerk (auth)",                   desc: "Free to 10K MAU",                        inr: "₹0–₹2,100/mo" },
      { item: "Resend / SendGrid (email)",      desc: "10K emails/mo free on Resend",           inr: "₹0–₹800/mo" },
      { item: "Chargebee (billing)",            desc: "0.6% of revenue after free tier",        inr: "% of revenue" }
    ],
    totalRange: "₹5,000 – ₹12,000 / mo (pre-revenue phase)",

    redflag: {
      title: "Multi-Tenant Data Isolation — The Silent Killer",
      desc: "B2B SaaS data isolation bugs are catastrophic. Supabase's Row-Level Security (RLS) is powerful but requires every single database query to filter by tenant_id at the policy level. The common mistake: forgetting RLS on one admin endpoint leaks all customer data. Mandatory actions: (1) Enable RLS on every table from day 1, (2) Write integration tests that assert cross-tenant isolation using two different test accounts, (3) Use separate Supabase schemas per tenant for high-compliance customers (banking, government). A single isolation bug during enterprise security review has ended Indian SaaS companies' deals."
    },

    sources: [
      { text: "Chargebee founder interview — Rails monolith to $1M ARR, 'boring infrastructure' philosophy",  url: "https://www.chargebee.com/blog/" },
      { text: "Supabase pricing — Pro plan $25/mo (~₹2,100), RLS documentation and 8 GB DB limit",           url: "https://supabase.com/pricing" },
      { text: "Vercel pricing — Pro plan $20/mo (~₹1,700), serverless functions and edge network",            url: "https://vercel.com/pricing" },
      { text: "Masters India GST API — GSTIN validation, e-invoicing IRP integration, ₹2/call",              url: "https://www.mastersindia.co/api-products/" }
    ]
  },

  // ─────────────────────────────────────────────────────────
  // EDTECH
  // ─────────────────────────────────────────────────────────
  edtech: {
    title: "DigiLocker-Integrated Edtech Stack",
    subtitle: "WhatsApp over email for student comms (95% vs 20% open rate). DigiLocker for verified certificates. Django for fast backend iteration — what upGrad proved at scale.",

    realStartup: {
      name: "upGrad (early architecture, 2015–2019)",
      desc: "upGrad's engineering blog and AWS case study confirm Django + PostgreSQL on AWS Mumbai for content delivery and student progress tracking. Post-2018, WhatsApp Business API replaced email for student communication — their engineering posts document a 3× engagement improvement. upGrad scaled to ₹1,000 Cr revenue on Django without a major backend rewrite.",
      link: "https://engineering.upgrad.com/",
      observation: "upGrad's WhatsApp-first student communication strategy drove 3× engagement vs email — documented in their engineering blog posts."
    },

    stack: {
      hosting:  { label: "☁ Hosting",  tool: "DigitalOcean Bangalore or AWS Mumbai",         reason: "DigitalOcean Bangalore ($12/mo = ~₹1,000/mo) is a valid, cheaper alternative to AWS for edtech MVPs. DPDPA requires data in India; DO Bangalore satisfies this. Upgrade to AWS ECS when you hit 10K concurrent students or need RDS-level managed databases.",                  cost: "DO: ~₹1,000/mo | AWS EC2 t3.medium: ~₹2,780/mo", contrarian: false },
      frontend: { label: "🖥 Frontend", tool: "Next.js + Video.js (course player)",          reason: "SEO on course landing pages is your primary organic acquisition channel — Next.js SSR handles this. Video.js with CloudFront signed URLs for DRM-protected course content. Critical: lazy-load everything for India's 4G users on low-RAM devices. Lighthouse score > 70 on mobile is mandatory.",  cost: "Vercel free → ~₹1,700/mo",                        contrarian: false },
      backend:  { label: "⚙ Backend",  tool: "Django + Celery (Python)",                    reason: "upGrad, Unacademy, and Byju's all use Python backends. Django admin is invaluable for course content ops without building a custom CMS. Celery + Redis handles: certificate generation queue, progress reminder emails, and assignment grading jobs. Battle-tested at edtech scale.",  cost: "Included in hosting above",                        contrarian: false },
      database: { label: "🗄 Database", tool: "PostgreSQL + Redis + S3 (video storage)",    reason: "Student progress data must be queryable for analytics and reporting. PostgreSQL JSONB for flexible quiz responses and course completion events. Redis for live class participant counts and session management. S3 Mumbai (~₹2.08/GB/mo) for video; HLS streaming via CloudFront reduces bandwidth costs ~60%.", cost: "S3: ~₹420/mo | Redis: ~₹800/mo | PG: ~₹2,100/mo", contrarian: false },
      auth:     { label: "🔐 Auth",     tool: "Firebase Phone Auth + Google Sign-In",        reason: "Indian edtech users strongly prefer Google or phone-number login over email + password. Firebase Phone OTP uses TRAI-registered infrastructure — no DLT headaches for the founder. Free: 10K SMS/mo, then ₹0.31/SMS. 70% of edtech signups in India are via Google OAuth.",               cost: "Free to 10K SMS; ₹0.31/SMS after",                contrarian: false },
      payments: { label: "💸 Payments", tool: "Razorpay + Razorpay EMI / Cardless EMI",      reason: "High-ticket edtech courses need EMI to convert. Razorpay's EMI on cards and Cardless EMI (via Zest, ePayLater) measurably improves conversion at ₹10K+ price points. No-cost EMI available for courses above ₹3K when banks participate. EMI transactions cost 3% + GST.",           cost: "2–3% + GST per transaction",                       contrarian: false }
    },

    india: {
      tool: "DigiLocker API — Certificate Issuance + Academic Verification",
      desc: "DigiLocker (digilocker.gov.in/api) enables two critical edtech flows: (1) ISSUE — your platform issues course completion certificates directly into a student's DigiLocker, equivalent to a government-verified digital credential that employers can verify without printing; (2) PULL — verify a student's Class 10/12 marksheets and college degrees before admission, reducing fraudulent applications. API registration is free via MeitY. Integration takes 3–5 engineering days.",
      link: "https://www.digilocker.gov.in/api"
    },

    costs: [
      { item: "DigitalOcean Droplet (Bangalore)", desc: "2 vCPU, 4 GB RAM, 80 GB SSD",           inr: "~₹1,000/mo"  },
      { item: "AWS S3 Mumbai (video storage)",    desc: "200 GB course video content",             inr: "~₹420/mo"    },
      { item: "CloudFront (video CDN)",           desc: "500 GB data transfer/mo",                 inr: "~₹700/mo"    },
      { item: "PostgreSQL (DO Managed DB)",       desc: "1 GB RAM, 15 GB storage",                 inr: "~₹1,200/mo"  },
      { item: "Redis (DO Managed)",               desc: "Sessions, Celery broker",                 inr: "~₹800/mo"    },
      { item: "WhatsApp Business (via Interakt)", desc: "1,000 free conversations/mo, then billed", inr: "₹0–₹2,500/mo" }
    ],
    totalRange: "₹5,000 – ₹15,000 / mo",

    redflag: {
      title: "UGC Norms for Online Credentials + NSDC Accreditation Trap",
      desc: "If your edtech platform awards any degree, diploma, or certificate claiming academic equivalence, UGC's ODL (Open & Distance Learning) regulations mandate institutional affiliation. Without UGC recognition, your 'certificates' have zero value for government jobs or postgraduate admissions. Many edtech founders pitch 'degree equivalent' courses and receive UGC notices. Safer framing: 'industry certification' or 'skill credential' — but to give it market value, partner with a NSDC-recognised Sector Skill Council (SSC). NSDC registration takes 3–6 months. Plan this before you write course content."
    },

    sources: [
      { text: "upGrad Engineering Blog — Django + Python backend, WhatsApp engagement strategy documented",  url: "https://engineering.upgrad.com/" },
      { text: "DigiLocker API documentation — MeitY official, certificate issuance + verification flows",   url: "https://www.digilocker.gov.in/api" },
      { text: "AWS Mumbai S3 pricing — $0.025/GB/mo = ~₹2.08/GB (April 2026 rates)",                       url: "https://aws.amazon.com/s3/pricing/" },
      { text: "Firebase Phone Auth pricing — 10K SMS free/mo, ₹0.31/SMS after",                            url: "https://firebase.google.com/pricing" }
    ]
  },

  // ─────────────────────────────────────────────────────────
  // AGRITECH
  // ─────────────────────────────────────────────────────────
  agritech: {
    title: "Offline-First Agritech Stack",
    subtitle: "Radical offline-first design. Most Indian farmers are on 2G or intermittent connectivity. A cloud-first conventional design fails. eNAM + PM-KISAN + Aadhaar integration included.",

    realStartup: {
      name: "DeHaat (Bihar / UP focus, Series A 2020)",
      desc: "DeHaat's engineering posts and job listings (2020–2022) confirm Django + PostgreSQL for their core backend, with a Flutter offline-capable app for field agents. Their 'hub and spoke' rural model explicitly required offline-first mobile design — agents in Bihar operate with zero internet connectivity. AWS Mumbai for central data sync.",
      link: "https://www.linkedin.com/company/dehaat/posts/",
      observation: "DeHaat confirmed Flutter offline-first was non-negotiable for field agents in Bihar and UP — connectivity assumptions killed three prior app iterations."
    },

    stack: {
      hosting:  { label: "☁ Hosting",  tool: "AWS Mumbai (ap-south-1) — t3.small",              reason: "Agritech data (land records, crop data, soil reports) is sensitive under DPDPA and may fall under Digital Agriculture Mission data sovereignty guidelines. AWS Mumbai is the compliant choice. t3.small (~₹1,500/mo) sufficient for MVP serving ~2K active farmers with async data sync.",             cost: "~₹1,500/mo (t3.small, 1-yr reserved)",            contrarian: false },
      frontend: { label: "🖥 Frontend", tool: "Flutter (offline-first mobile) — NOT React Native", reason: "Flutter's offline capabilities via Hive and Drift local databases are superior for intermittent connectivity. DeHaat and AgroStar use Flutter for field agents. Flutter's rendering engine works without internet; React Native's JS bridge is unreliable on 2G. For rural India, Flutter offline-first is non-negotiable.",                                                                              cost: "App build + Play Store fee: ~₹1,800/yr",           contrarian: true, contrarianNote: "Against the conventional React Native recommendation. Flutter's built-in offline persistence (Hive/Drift SQLite) and native rendering survives 2G dropouts where React Native's JS bridge fails. Source: DeHaat engineering LinkedIn posts." },
      backend:  { label: "⚙ Backend",  tool: "Django (Python) + Celery for data pipelines",     reason: "Python dominates agritech integrations: weather APIs (IMD, OpenWeatherMap), satellite imagery (Sentinel Hub), soil APIs all have Python SDKs. Django ORM handles complex farm-plot relational models. Celery runs daily satellite/weather data fetch cron jobs (typically at 10PM so data is ready when farmers check apps at 6AM).",                                                              cost: "Included in hosting",                              contrarian: false },
      database: { label: "🗄 Database", tool: "PostgreSQL + PostGIS extension",                  reason: "Geo-spatial queries are core to agritech: 'show all farms within 5 km of this mandi', field boundary mapping, soil-zone detection. PostGIS extension on PostgreSQL handles this without a separate geo database — free, runs on RDS. Mobile app uses SQLite locally (Drift) and syncs to PostgreSQL when connectivity resumes.",                                                                     cost: "RDS t3.micro + PostGIS: ~₹1,200/mo",              contrarian: false },
      auth:     { label: "🔐 Auth",     tool: "Aadhaar OTP (UIDAI) + SMS fallback",             reason: "Most farmers do not have email. Aadhaar OTP authentication via UIDAI AUA/KUA provides identity-verified onboarding — mandatory for PM-KISAN disbursement integrations. SMS OTP fallback for Aadhaar failures (~15% error rate). UIDAI AUA registration is free but takes 4–6 weeks.",         cost: "₹0 Aadhaar OTP + ₹0.12–₹0.50/SMS for fallback",  contrarian: false },
      payments: { label: "💸 Payments", tool: "RazorpayX Bulk Payouts + PFMS (govt subsidies)",  reason: "FPO (Farmer Producer Organisation) payouts via RazorpayX bulk payouts to bank accounts. UPI QR for input purchases at kiosks. For government subsidy disbursements (PM-KISAN, PMKSY), use direct PFMS API — not a commercial payment gateway. Razorpay for B2C; PFMS for G2C.",               cost: "₹0 bank transfers (subsidies); 2% + GST for marketplace", contrarian: false }
    },

    india: {
      tool: "eNAM API + PM-KISAN Beneficiary Status API",
      desc: "eNAM (enam.gov.in) is the government's digital mandi platform connecting 1.76 Cr farmers to 1,361 mandis. The eNAM API provides real-time mandi price discovery for 150+ commodities — a critical farmer retention feature. PM-KISAN Beneficiary Status API (pmkisan.gov.in/beneficiarystatus) verifies farmer eligibility and tracks the ₹6,000/year direct benefit transfer — enabling pre-approved credit products on your platform.",
      link: "https://enam.gov.in/web/resources/API_Documents"
    },

    costs: [
      { item: "AWS EC2 t3.small (Mumbai)",    desc: "2 vCPU, 2 GB RAM, 1-yr reserved",      inr: "~₹1,500/mo"    },
      { item: "RDS PostgreSQL + PostGIS",     desc: "Farm geo-data, t3.micro",               inr: "~₹1,200/mo"    },
      { item: "S3 (satellite imagery cache)", desc: "50 GB cached for offline sync",         inr: "~₹200/mo"      },
      { item: "SMS (MSG91 / Twilio)",         desc: "OTP + crop advisory alerts",            inr: "₹0.12–₹0.50/SMS" },
      { item: "IMD Weather API",              desc: "Indian Meteorological Dept — free tier", inr: "₹0"            },
      { item: "Flutter app (Play Store)",     desc: "Annual developer account fee",          inr: "~₹1,800/yr"    }
    ],
    totalRange: "₹3,500 – ₹8,000 / mo",

    redflag: {
      title: "Digital Agriculture Mission (DAM) Data Sovereignty + APMC Licensing",
      desc: "The government's Digital Agriculture Mission (2021–2026) will require mandatory integration with the Agristack (Farmers' Database) for any app receiving government subsidies or accessing PM-KISAN data. The Agristack's land records integration is still rolling out — your data model must support LGD (Local Government Directory) codes and Bhu-Aadhaar (unique farm ID) from the start or face an expensive migration. Additionally, if your platform facilitates agricultural commodity trading, AGMARK regulations and APMC state licensing apply — requirements vary by state, with UP and Bihar being especially complex. Consult a state agri-law specialist before enabling trading features."
    },

    sources: [
      { text: "DeHaat LinkedIn engineering posts — Flutter offline-first, Django backend confirmed",            url: "https://www.linkedin.com/company/dehaat/posts/" },
      { text: "eNAM API documentation — government mandi price discovery and trading API",                     url: "https://enam.gov.in/web/resources/API_Documents" },
      { text: "UIDAI AUA/KUA registration — Aadhaar OTP authentication integration for apps",                 url: "https://uidai.gov.in/ecosystem/authentication-devices-documents/developer-section.html" },
      { text: "PM-KISAN beneficiary status API — farmer eligibility verification endpoint",                   url: "https://pmkisan.gov.in/beneficiarystatus" }
    ]
  }
};

// ─────────────────────────────────────────────────────────
// ROUTING: pick the right stack key given the 4 inputs
// ─────────────────────────────────────────────────────────
function resolveStackKey(stage, team, budget, sector) {
  if(sector=="fintech") {
    if(stage === "growth" || stage === "mature") {
      return "fintech_growth";
    }
    return "fintech_idea";
  }

  return sector;
}
