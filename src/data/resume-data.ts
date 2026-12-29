export interface CaseStudy {
  title: string;
  status?: string;
  stack: string[];
  problem: string;
  approach: string;
  result: string;
}

export interface WorkEntry {
  company: string;
  link: string;
  workMode?: string;
  badges: string[];
  impactBadges: string[];
  title: string;
  start: string;
  end: string;
  description: string[];
  caseStudies?: CaseStudy[];
}

export interface ProjectEntry {
  title: string;
  categories: readonly ("ai" | "fullstack" | "ml" | "viz")[];
  techStack: string[];
  impactBadges: string[];
  description: string;
  link: {
    label: string;
    href: string;
  };
  liveUrl?: string;
}

export const resumeData = {
  name: "Abhineet Menon",
  initials: "AM",
  location: "Austin, TX",
  locationLink: "",
  about:
    "I am a Software, Data, and AI Engineer who builds reliable systems end to end, from high-throughput data pipelines and low-latency AI memory architectures to production backends and web applications. With an MS in Computer Science from UIC (4.0 GPA) and prior experience as a Senior Data Engineer at LTIMindtree, I currently work across AI systems engineering at BalanX Bio and backend/data infrastructure at Shop SCOUT. I focus on measurable reliability, clear failure modes, and clean architecture that holds up under production constraints.",
  summary:
    "Software, Data, and AI Engineer with an MS in Computer Science from UIC (4.0 GPA) and 2+ years of enterprise data engineering experience at LTIMindtree. Currently building real-time multimodal AI memory and evaluation systems at BalanX Bio alongside distributed scraping, scheduling, and backend infrastructure at Shop SCOUT.",
  avatarUrl: "",
  resumeUrl: "./Abhineet_Menon_Resume.pdf",
  personalWebsiteUrl: "https://menonabhineet.github.io/portfolio",
  contact: {
    email: "menonabhineet@gmail.com",
    tel: "+13123940278",
    social: [
      {
        name: "GitHub",
        url: "https://github.com/menonabhineet",
        icon: "Github",
      },
      {
        name: "LinkedIn",
        url: "https://linkedin.com/in/menonabhineet",
        icon: "Linkedin",
      },
    ],
  },
  education: [
    {
      school: "University of Illinois Chicago",
      degree: "Master of Science in Computer Science",
      start: "Aug 2024",
      end: "May 2026",
      description:
        "GPA: 4.0/4.0 | Coursework: CS424 - Visualization & Visual Analytics, CS472 - Provably Correct Programming, CS473 - Compiler Design, CS476 - Programming Language Design, CS505 - Computability & Complexity Theory, CS511 - Artificial Intelligence II, CS533 - Deep Learning for Natural Language Processing, CS582 - Information Retrieval, CS594 - Foundations of Permissionless Systems",
    },
    {
      school: "University of Mumbai",
      degree: "Bachelor of Engineering in Information Technology",
      start: "Aug 2018",
      end: "May 2022",
      description:
        "GPA: 8.37/10 | Built foundational skills in Algorithms, Database Management, and Web Engineering.",
    },
  ],
  work: [
    {
      company: "BalanX Bio",
      link: "https://www.balanxbio.com/",
      workMode: "Remote",
      badges: [
        "Python",
        "AWS S3",
        "DynamoDB",
        "OpenSearch",
        "Redis",
        "Anthropic Claude",
        "Mem0",
        "Streamlit",
      ],
      impactBadges: [
        "150-250ms TTFT",
        "<1ms Entity & Async Writes",
        "95%+ Fast-Path Forget Gate",
        "AWS S3 Eval Pipeline",
      ],
      title: "AI Intern",
      start: "Aug 2026",
      end: "Present",
      description: [
        "Architected the affective long-term memory engine for a real-time multimodal AI wellness companion, replacing per-turn cloud LLM topic extraction (500-1,500ms) with a deterministic local semantic entity canonicalizer (<1ms CPU, zero token cost) and a noise-tolerant 3-of-5 sliding-window clustering gate over continuous VAD centroids and 27-category emotion vectors.",
        "Built tri-modal hybrid memory retrieval (semantic entity relevance, 27-dimensional affective cosine similarity, and 14-day Ebbinghaus recency decay) alongside physiological biomarker corroboration and emotional state-transition tracking to prevent perpetual-distress prompt loops.",
        "Cut Layer 4 response latency from 3.5-5.0s (and 20s+ under rate-limit backoff) down to 150-250ms time-to-first-token and <1ms synchronous memory write blocking via concurrent ThreadPoolExecutor dispatch, background async persistence pools, real-time token streaming, and eager embedder warmup.",
        "Engineered a coordinated Right-to-be-Forgotten engine with a 2-tier regex fast-path (<0.05ms, bypassing LLM classification on 95%+ of turns), 3-pass anti-resurrection deletion across Mem0, affective memory, and transcripts, a typed MemoryService facade, and Anthropic Claude proxy failover.",
        "Built the AWS S3 multimodal evaluation pipeline (write-only debug uploaders for preprocessing and GPU inference layers, 8-worker parallel S3 loader with presigned URL streaming, WAV dBFS stats, YuNet frame annotations, and per-reviewer Streamlit sync) verified with fake-S3 pytest suites, and served as Layer 4 technical owner for an external AI risk and privacy assessment (38 source-verified controls).",
      ],
      caseStudies: [
        {
          title: "Sub-Millisecond Affective Memory & Latency Optimization",
          stack: ["Python", "ThreadPoolExecutor", "Anthropic Claude", "Redis", "DynamoDB"],
          problem:
            "Per-turn cloud LLM topic extraction added 500-1,500ms and suffered synonym drift, while sequential memory lookups, summarization writes, and buffered replies pushed baseline turns to 3.5-5.0s (and 20s+ under rate limits).",
          approach:
            "Replaced cloud topic calls with a local deterministic entity canonicalizer and 3-of-5 VAD centroid plus 27-emotion cosine clustering. Parallelized memory search with emotion analysis, offloaded writes and summarization to background worker pools, pre-warmed embeddings at startup, and added real-time token streaming.",
          result:
            "Reduced entity grounding and synchronous write blocking to <1ms (0.67ms measured buffer append), achieved 150-250ms TTFT, and delivered 1.47x to 17x wall-clock speedups across multi-turn recall benchmarks.",
        },
        {
          title: "Coordinated Right-to-be-Forgotten & Memory Governance",
          stack: ["Python", "Mem0", "OpenSearch", "Pydantic", "Pytest"],
          problem:
            "Cloud memory indexing lag broke same-session recall, deleting a child fact could un-archive superseded versions, and calling an LLM forget classifier on every turn wasted latency and tokens.",
          approach:
            "Built a 2-tier regex and negative-pattern gate (<0.05ms) bypassing LLM classification on 95%+ of turns, synchronous multi-tier deletion with a 3-pass anti-resurrection loop, an in-memory session-fact lag bridge, and a typed MemoryService facade with 1.5s degraded-mode timeouts.",
          result:
            "Verified zero resurrected facts across automated end-to-end and temporal-spoofing suites, delivered 38 source-verified Layer 4 controls for an external AI privacy and risk assessment, and authored the Mem0 replacement scoping analysis.",
        },
        {
          title: "Zero-Download AWS S3 Multimodal Evaluation Pipeline",
          stack: ["AWS S3", "boto3", "Python", "Streamlit", "OpenCV / YuNet", "Pytest"],
          problem:
            "Reviewing face-detection crops, cleaned audio, and multimodal emotion predictions previously required each reviewer to download ~5 GB of ML models and run inference layers locally.",
          approach:
            "Built strictly write-only S3 debug uploaders wired into preprocessing and GPU inference services (pre-rendering YuNet bounding boxes and before/after WAV dBFS metrics), paired with an 8-worker parallel S3 loader, single-GET session summaries, browser-native presigned URL streaming, and per-reviewer JSON sync in Streamlit.",
          result:
            "Enabled zero-download team-wide visual review of multimodal evaluation runs directly from S3 with collision-free per-reviewer annotations and full offline verification via in-memory fake-S3 unit tests.",
        },
      ],
    },
    {
      company: "Shop SCOUT",
      link: "https://www.shoppingwithscout.com/",
      workMode: "Remote",
      badges: [
        "Python",
        "asyncio",
        "C#",
        ".NET",
        "T-SQL",
        "SQL Server",
        "AWS",
        "Swift",
      ],
      impactBadges: [
        "+55% Full-Load Throughput",
        "74% Fewer Weekly Checks",
        "2.7M Rows Rebuilt",
        "81 Merged PRs",
      ],
      title: "Backend Engineer Intern",
      start: "Jul 2026",
      end: "Present",
      description: [
        "Redesigned a Python/asyncio web scraper into two independent lanes (Chrome via Oxylabs residential proxies and the Zyte API) with bounded concurrency, AWS SQS backpressure, and time budgets, lifting throughput 55% (369 to 572 products/hour) on the first full-load production run and raising daily priced products by 47.6% while access-denied results fell by half.",
        "Built end-to-end pipeline observability across Python, C#/.NET, AWS S3, CloudWatch, SNS, and SQL Server: crash-safe write-once byte-range outcome logs, 3-source reconciliation accounting for every item in a 9,693-product run, live Slack alarms, and a 2.7M-row historical backfill across 533 runs proving a reported 97% collapse was mostly a logging change.",
        "Built the per-product cadence scheduling engine in C# and T-SQL (schema, data contract, rules, rollout switch, and reversible check-budget stored procedure) behind a 74% sustained reduction in weekly automated price checks alongside a teammate's retry back-off, plus pause/resume/snooze lifecycle jobs with false-drop alert guards.",
        "Replaced forgeable referral links with HMAC-signed, expiring tokens across the .NET API, iOS (Swift), AWS Lambda, and SQL Server (live in production), and built an auditable credit ledger, repeat-safe tier promotion job, SSRF-safe share-link resolver, and barcode-only (GTIN) product index.",
        "Owned the automated checkout order path in .NET on the Henry Labs checkout API (sandbox, pre-launch) with atomic SQL claim-once pick-up, vendor idempotency keys, a database kill switch, and a fail-closed C# type-system approval gate; merged 81 PRs across Python, C#/.NET, and SQL with tests making up roughly half of added lines.",
      ],
      caseStudies: [
        {
          title: "Unblocking a Dual-Lane Price-Tracking Scraper",
          stack: [
            "Python",
            "asyncio",
            "Chrome DevTools Protocol",
            "Zyte API",
            "Oxylabs",
            "AWS SQS",
          ],
          problem:
            "Processing 10 mixed products per batch waited on the slowest item, so a single 300-second vendor render stalled nine others. Throughput sat at 369 products/hour against a 433/hour daily load, leaving expired SQS messages unseen after 24 hours.",
          approach:
            "Measured vendor tail latency (about 1 in 6 requests hit the 300s cap), split Chrome and Zyte into independent lanes with per-lane concurrency caps, bounded queues, time budgets, and stale-work hand-back, and routed anti-bot blocked retailers (PerimeterX, Akamai, Cloudflare) through Zyte.",
          result:
            "Reached 572 products/hour (+55%) on the first full-load production run, averaged ~560 captures/hour across three runs against a 450/hour target, and increased daily priced products by 47.6% (2,348 to 3,466).",
        },
        {
          title: "Three-Source Pipeline Reconciliation & 2.7M Row Backfill",
          stack: ["Python", "C# / .NET", "AWS S3", "CloudWatch", "SNS", "SQL Server"],
          problem:
            "Failed scrapes left no audit record and daily reports excluded failures from the denominator, causing reported success rates to climb when capture actually degraded.",
          approach:
            "Logged one JSONL record per attempt using crash-safe write-once S3 objects keyed by byte range so retries never duplicate rows. Built a 3-source monitor comparing queued (CloudWatch), captured (S3), and stored (SQL Server) counts, plus a completed-run completeness alarm.",
          result:
            "Accounted for every missing item in a 9,693-product run (9,531 captured and stored) and rebuilt 2.7M historical rows across 533 runs from S3 keys and logs, proving a feared 97% collapse was mostly a logging change.",
        },
        {
          title: "Per-Product Cadence Engine, Security & Pre-Launch Audits",
          stack: ["C# / .NET", "T-SQL", "SQL Server", "Swift", "AWS Lambda"],
          problem:
            "Every product was checked on one global schedule regardless of price movement frequency, referral links carried raw user IDs, and planned price-comparison alerts lacked live accuracy validation.",
          approach:
            "Built per-product due dates with SQL-enforced transition rules and a reversible check-budget stored procedure, shipped HMAC-signed expiring referral tokens across .NET, Swift, Lambda, and SQL Server, and audited live retailer claims and identifier coverage before rollout.",
          result:
            "Weekly checks fell 74% (about 37,800 to 9,600) and held for eight weeks with a teammate's retry back-off; signed referrals shipped live; live sampling caught a 49% accuracy rate on a proposed alert (vs. 98% bar) and corrected a 67% coverage forecast to 29.6% (verified at 29.2% post-fix).",
        },
        {
          title: "Never-Buy-Twice Automated Checkout Order Path",
          status: "Sandbox / Pre-Launch",
          stack: ["C# / .NET", "SQL Server", "T-SQL", "Henry Labs API", "xUnit"],
          problem:
            "When automated software places purchases on a user's behalf, crashes, queue redeliveries, or concurrent workers must never trigger a duplicate or unapproved order.",
          approach:
            "Combined two independent guards (a single-winner atomic SQL claim with timestamp fencing plus an instruction-scoped vendor idempotency key), a fresh-read database kill switch, stage-level evidence logging with secret redaction, and a fail-closed approval gate enforced by the C# type system.",
          result:
            "Multi-process race tests produced exactly one winner in every trial (compared with 10 duplicate orders when guards were removed), full sandbox rehearsals blocked every invalid case, and testing surfaced sandbox quote-to-charge variance before any production rollout.",
        },
      ],
    },
    {
      company: "LTIMindtree",
      link: "https://www.ltimindtree.com",
      badges: ["Snowflake", "Azure ADF", "SQL", "Python"],
      impactBadges: [
        "20% Runtime Reduction",
        "40% Latency Drop",
        "Led 10 Engineers",
        "Real-Time ADF Pipelines",
      ],
      title: "Senior Data Engineer",
      start: "Aug 2022",
      end: "Mar 2024",
      description: [
        "Engineered large-scale ETL pipelines to migrate legacy data from SQL Server to Snowflake, achieving a 20% reduction in reporting runtime and improving overall data reliability.",
        "Spearheaded optimization of complex Snowflake query logic and materialized views, cutting data retrieval latency by up to 40% for critical business dashboards.",
        "Led a 10-member cross-functional team of interns, managing end-to-end sprint lifecycles and removing technical blockers to maintain 100% on-time milestone delivery.",
        "Architected and deployed incremental-load pipelines using Azure Data Factory (ADF), maintaining reliable data availability and consistency for downstream analytics teams.",
      ],
    },
    {
      company: "Abner Security",
      link: "https://abnersecurity.com",
      badges: ["Web Dev", "WordPress", "SEO", "PHP"],
      impactBadges: [
        "+30% Organic Traffic",
        "Security Plugin Hardening",
        "Asset Delivery Optimization",
      ],
      title: "Web Development Intern",
      start: "May 2021",
      end: "Sep 2021",
      description: [
        "Revamped the company's core web platform from the ground up, implementing responsive design, modern UI/UX, and technical SEO strategies that drove a 30% increase in organic traffic.",
        "Hardened site security by auditing and customizing third-party plugins, establishing strict validation protocols, and mitigating common web vulnerabilities.",
        "Optimized global asset delivery and caching strategies via CDN integrations, reducing page load times and improving Lighthouse performance scores.",
      ],
    },
    {
      company: "Innovatiive Creators",
      link: "",
      badges: ["PHP", "MySQL", "Backend", "Analytics"],
      impactBadges: [
        "40% Faster Content Ops",
        "30% Query Optimization",
        "Centralized Analytics Dashboard",
      ],
      title: "Web Developer Intern",
      start: "Oct 2020",
      end: "Nov 2020",
      description: [
        "Architected a custom PHP-based Content Management System (CMS) for the National Institute of Hospitality Management, streamlining content updates by 40% for non-technical staff.",
        "Developed a centralized administrative dashboard integrating real-time traffic analytics, student enrollment data, and automated lead management workflows.",
        "Refactored and normalized the legacy MySQL database schema, eliminating data redundancy and applying targeted indexing to improve query performance by 30%.",
      ],
    },
  ] as WorkEntry[],
  skills: {
    languages: [
      "Python",
      "C#",
      "TypeScript",
      "JavaScript",
      "SQL",
      "T-SQL",
      "C",
      "C++",
      "Java",
      "Swift",
    ],
    dataTools: [
      "AWS",
      "SQL Server",
      "DynamoDB",
      "OpenSearch",
      "Snowflake",
      "Redis",
      "PostgreSQL",
      "Azure Data Factory",
      "Supabase",
      "ChromaDB",
      "FAISS",
    ],
    frameworks: [
      "Next.js",
      "React",
      ".NET",
      "asyncio",
      "Anthropic Claude",
      "LangChain",
      "PyTorch",
      "Streamlit",
      "Flask",
      "Zustand",
      "Tailwind CSS",
    ],
    devTools: [
      "Docker",
      "Git",
      "GitHub Actions",
      "Linux",
      "Pytest",
      "Vitest",
      "xUnit",
      "Chrome DevTools Protocol",
      "Zyte API",
      "Oxylabs",
      "MCP",
    ],
  },
  projects: [
    {
      title: "Pro Pundits League - FPL Addon Platform",
      categories: ["fullstack", "ai"],
      techStack: [
        "Next.js",
        "React",
        "Supabase",
        "TypeScript",
        "Tailwind CSS",
        "PostgreSQL",
        "Vercel Cron",
      ],
      impactBadges: [
        "Real-Time FPL API Sync",
        "PostgreSQL RLS & OAuth",
        "Automated Cron Scoring & PWA",
      ],
      description:
        "Full-stack companion web application and PWA for Fantasy Premier League mini-leagues featuring Survivor knockout tournaments, exact score predictions, fixture difficulty ratings, and Web Push deadline alerts. Powered by Next.js App Router, Supabase (PostgreSQL, Row-Level Security, OAuth), and four scheduled Vercel Cron pipelines that sync official Premier League fixtures, live scores, and automated leaderboard grading.",
      link: {
        label: "GitHub",
        href: "https://github.com/menonabhineet/fpl-addon-app",
      },
      liveUrl: "https://pro-pundits-league.vercel.app",
    },
    {
      title: "MCP & LLM Security Gateway Suite",
      categories: ["ai", "fullstack"],
      techStack: [
        "TypeScript",
        "MCP",
        "Node.js",
        "SSE Streaming",
        "Zod",
        "Vitest",
      ],
      impactBadges: [
        "77 Passing Tests",
        "TTFT <40ms PII Guardrail",
        "Interactive Live Visualizer",
      ],
      description:
        "Built for a Forward Deployed Engineer technical assessment: a zero-dependency monorepo implementing a strict stdio-isolated MCP server with Zod schema validation, an RBAC HTTP security gateway proxy with 2MB DoS protection, an O(1) rolling-window SSE streaming PII redaction guardrail (handling cross-chunk splits at <40ms TTFT), and a token-aware sliding-window rate limiter with 3s failover routing, plus an interactive GitHub Pages visualizer.",
      link: {
        label: "GitHub",
        href: "https://github.com/menonabhineet/QuilrAI-assessment",
      },
      liveUrl: "https://menonabhineet.github.io/QuilrAI-assessment/",
    },
    {
      title: "10-K Financial QA - Layout-Aware RAG",
      categories: ["ai"],
      techStack: [
        "Python",
        "ChromaDB",
        "DeepSeek",
        "Streamlit",
        "Sentence-Transformers",
        "pdfplumber",
      ],
      impactBadges: [
        "90.5% Eval Accuracy (19/21)",
        "Spatial Table Preservation",
        "Strict Metadata Filtering",
      ],
      description:
        "Built for a technical assessment on grounded financial QA over dense SEC 10-K filings (Apple, NVIDIA, JPMorgan, Walmart, Caterpillar, Coca-Cola). Preserves balance sheet row-column structure with pdfplumber whitespace extraction and overlapping chunks, paired with ChromaDB vector search, deterministic ticker metadata filtering, and raw retrieved-context inspection. Achieved 19/21 (90.5%) on a 4-category QA evaluation suite.",
      link: {
        label: "GitHub",
        href: "https://github.com/menonabhineet/10K-QA",
      },
    },
    {
      title: "MathSCV - Multi-Agent Reasoning Architecture",
      categories: ["ai"],
      techStack: [
        "Python",
        "DeepSeek",
        "Multi-Agent Systems",
        "Prompt Engineering",
        "LLM Evaluation",
      ],
      impactBadges: [
        "Solver-Critic-Verifier",
        "Benchmarked 4 Baselines",
        "GSM8K / SVAMP / ASDiv",
      ],
      description:
        "Multi-agent debate and verification study (Solver-Critic-Verifier) built with DeepSeek-V4-Flash to evaluate mathematical reasoning and arithmetic error correction. Designed a token-efficient Unified Evaluation Engine recycling K=3 candidate traces across 4 baselines (Single-Agent CoT, Self-Consistency Voting, Self-Refine, and Basic Debate) over GSM8K, SVAMP, and ASDiv, quantifying Degeneration-of-Thought failure modes and token trade-offs.",
      link: {
        label: "GitHub",
        href: "https://github.com/menonabhineet/mathSCV",
      },
    },
    {
      title: "CaseQuery - Legal RAG System",
      categories: ["ai"],
      techStack: ["Python", "FAISS", "BM25", "Llama-3", "REST APIs"],
      impactBadges: [
        "50% ROUGE-L Improvement",
        "FAISS + BM25 Hybrid Retrieval",
        "CUAD & CaseLaw Grounding",
      ],
      description:
        "Retrieval-Augmented Generation system for legal question answering across the CUAD contract dataset and Illinois CaseLaw Access Project. Combines dense FAISS embeddings, BM25 sparse retrieval, and reranking with a structured evaluation pipeline (Recall@k, MRR, ROUGE-L, BERTScore), anchoring answers to specific clauses and cases for a 50% ROUGE-L gain over zero-shot baselines.",
      link: {
        label: "GitHub",
        href: "https://github.com/menonabhineet/caseQuery",
      },
    },
    {
      title: "ReceiptSense - Serverless AWS Expense Platform",
      categories: ["fullstack", "ai"],
      techStack: [
        "AWS",
        "Python",
        "DynamoDB",
        "Amazon Textract",
        "Amazon Bedrock",
        "API Gateway",
      ],
      impactBadges: [
        "Event-Driven AWS Lambda",
        "Textract OCR + Claude-3",
        "Presigned S3 Uploads & CSV",
      ],
      description:
        "Fully serverless expense tracking platform built on AWS Lambda, API Gateway, S3, and DynamoDB. Uploading a receipt via presigned S3 URLs automatically triggers OCR extraction in Amazon Textract, vendor normalization and category tagging via Amazon Bedrock (Claude-3), interactive vendor/month filtering with visualizations, and one-click CSV export.",
      link: {
        label: "GitHub",
        href: "https://github.com/menonabhineet/ReceiptSense",
      },
    },
    {
      title: "HVAC Field Estimate - On-Site Quoting PWA",
      categories: ["fullstack"],
      techStack: [
        "Next.js",
        "React",
        "Zustand",
        "Tailwind CSS",
        "TypeScript",
        "Fuse.js",
        "PWA",
      ],
      impactBadges: [
        "Offline-Resilient PWA",
        "Fuzzy Search & Barcode Scan",
        "Native Print-to-PDF Layout",
      ],
      description:
        "Built for a full-stack technical assessment: a mobile-first, client-side Progressive Web App enabling HVAC technicians to build on-site estimates and quotes. Features a responsive mobile stepper and desktop split-pane layout, persistent Zustand state in localStorage, Fuse.js fuzzy search, camera barcode scanning (react-zxing), and dedicated print CSS for clean mobile PDF export.",
      link: {
        label: "GitHub",
        href: "https://github.com/menonabhineet/hvac-field-estimate",
      },
      liveUrl: "https://menonabhineet.github.io/hvac-field-estimate/",
    },
    {
      title: "NYC Restaurant Inspection Analytics & UMAP Explorer",
      categories: ["viz", "ml"],
      techStack: [
        "Python",
        "Vega-Lite",
        "UMAP",
        "Pandas",
        "Altair",
        "JavaScript",
        "GeoJSON",
      ],
      impactBadges: [
        "280k+ Inspections Analyzed",
        "UMAP Semantic Clustering",
        "Linked Multi-View Dashboards",
      ],
      description:
        "Interactive multi-view visual analytics platform built for UIC CS424, analyzing 280,000+ NYC Department of Health restaurant inspections across 25,000+ establishments. Projects high-dimensional violation vectors via UMAP into linked Vega-Lite and JavaScript dashboards with global interval brushing, seasonal heatmaps, MODZCTA geospatial choropleths, and longitudinal trends.",
      link: {
        label: "GitHub",
        href: "https://github.com/menonabhineet/NYC-restaurant-viz",
      },
      liveUrl: "https://menonabhineet.github.io/NYC-restaurant-viz/",
    },
    {
      title: "Bluejay Compiler",
      categories: ["fullstack"],
      techStack: [
        "C",
        "Flex",
        "Bison",
        "MIPS Assembly",
        "AST & IR",
        "Compiler Design",
      ],
      impactBadges: [
        "End-to-End C Compiler",
        "Flex & Bison Frontend",
        "MIPS Codegen & Optimization",
      ],
      description:
        "End-to-end optimizing compiler written in C for the statically typed Bluejay language targeting MIPS assembly (UIC CS473). Implemented lexical and syntactic analysis with Flex and Bison, AST construction, scoped symbol tables, strict type checking, IR lowering with tree canonicalization, stack frame activation records, MIPS code generation, and optimization passes.",
      link: {
        label: "Academic / Coursework",
        href: "",
      },
    },
    {
      title: "Word Add-in - Document Redaction Suite",
      categories: ["fullstack"],
      techStack: [
        "TypeScript",
        "Office.js",
        "Word JavaScript API",
        "Regex",
        "HTML5",
        "CSS3",
      ],
      impactBadges: [
        "Automated PII De-Identification",
        "WordApi 1.5+ Track Changes",
        "Multi-Pattern Regex Engine",
      ],
      description:
        "Built for an Office Add-in technical challenge using Office.js and TypeScript to automate PII de-identification and compliance headers inside Microsoft Word. Uses normalized multi-pattern regex matching to redact emails, phones, SSNs, credit cards, employee IDs, and MRNs while enabling WordApi 1.5+ Track Changes and injecting confidential document headers.",
      link: {
        label: "GitHub",
        href: "https://github.com/menonabhineet/Word-Addin-For-Document-Redaction",
      },
    },
    {
      title: "BattyCoda - Acoustic Classification",
      categories: ["ml", "viz"],
      techStack: [
        "Open Source",
        "Python",
        "Streamlit",
        "Signal Processing",
        "Matplotlib",
      ],
      impactBadges: [
        "Open Source Contribution",
        "Acoustic Signal Processing",
        "Sonogram Frequency Analysis",
      ],
      description:
        "Contributed to an open-source research application for classifying bat echolocation calls via sonogram analysis, implementing an audio playback speed toggle for detailed acoustic inspection and resolving frequency rendering bugs.",
      link: {
        label: "GitHub",
        href: "https://github.com/menonabhineet/battycoda",
      },
    },
    {
      title: "Receipt Volume Forecasting Engine",
      categories: ["ml", "viz"],
      techStack: [
        "Python",
        "NumPy",
        "Flask",
        "Matplotlib",
        "Docker",
        "Polynomial Regression",
      ],
      impactBadges: [
        "Custom NumPy Model",
        "Public Docker Image",
        "Interactive Forecast Charts",
      ],
      description:
        "Machine learning web app that forecasts monthly retail receipt volumes using a polynomial regression model implemented from scratch in NumPy. Wrapped in a Flask interface with dynamic month selection, side-by-side historical comparisons, and dual Matplotlib forecast charts, packaged as a portable Docker container.",
      link: {
        label: "GitHub",
        href: "https://github.com/menonabhineet/receiptCountPrediction",
      },
    },
    {
      title: "IPL Match Predictive Model",
      categories: ["ml", "viz"],
      techStack: [
        "Python",
        "Scikit-learn",
        "Flask",
        "Pandas",
        "Data Visualization",
      ],
      impactBadges: [
        "Published Research (IJCS 2022)",
        "84% Prediction Accuracy",
        "Flask Prediction Web App",
      ],
      description:
        "Predictive analytics application forecasting IPL cricket match outcomes at 84% accuracy from historical team strength and match-condition features engineered with Pandas and Scikit-learn, served via a Flask web interface. Published in the Indian Journal of Computer Science (Vol. 7, Issue 3, 2022; DOI: 10.17010/ijcs/2022/v7/i3/171267).",
      link: {
        label: "GitHub",
        href: "https://github.com/menonabhineet/IPL-Prediction",
      },
    },
    {
      title: "Gym Buddy - Health Tracking Suite",
      categories: ["fullstack"],
      techStack: ["Android SDK", "Java", "XML", "SQLite", "Mobile Architecture"],
      impactBadges: [
        "Native Android App (Java)",
        "Offline SQLite Storage",
        "Workout & Macro Tracking",
      ],
      description:
        "Native Android health tracking application built with Java and custom XML layouts, backed by a local SQLite database for offline persistence. Includes personalized workout planning, daily diet macro tracking, and a real-time BMI calculator.",
      link: {
        label: "GitHub",
        href: "https://github.com/Elite-R-P-W-N/Gym-Buddy",
      },
    },
  ] as ProjectEntry[],
};
