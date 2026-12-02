export interface QuizQuestion {
  q: string;
  opts: string[];
  ans: number;
}

export interface AcademyCourse {
  slug: string;
  title: string;
  group: string;
  iconName: "keyboard" | "code" | "cpu" | "smartphone" | "palette" | "trending" | "chart" | "cloud" | "shield" | "briefcase";
  feePkr: number;
  batch: string;
  desc: string;
  modules: string[];
  quiz: QuizQuestion[];
}

export const ACADEMY_COURSES: AcademyCourse[] = [
  {
    slug: "english-typing-mastery",
    title: "English Business Typing & Speed Mastery",
    group: "Typing & Productivity",
    iconName: "keyboard",
    feePkr: 6000,
    batch: "Q4-2026",
    desc: "Interactive 3D virtual keyboard lessons, weak-key heatmap, Crystal Word Rush game, and official >=35 Net WPM / >=85% Accuracy exam.",
    modules: ["Home Row & Finger Ergonomics", "Top & Bottom Row Speed Drills", "Punctuation, Numbers & Business Emails", "Legal & Corporate Drafting Precision", "Official Timed Exam (>=35 WPM, >=85% Acc)"],
    quiz: [
      { q: "Which fingers rest on the F and J home-row keys?", opts: ["Middle Fingers", "Index Fingers", "Ring Fingers", "Thumbs"], ans: 1 },
      { q: "What is the minimum Net WPM required to pass Al Ghadeer's official typing exam?", opts: ["25 WPM", "30 WPM", "35 WPM", "50 WPM"], ans: 2 },
      { q: "What is the minimum accuracy percentage required for certification?", opts: ["70%", "80%", "85%", "95%"], ans: 2 },
      { q: "How many characters equal one standard typing word in WPM?", opts: ["4", "5", "6", "8"], ans: 1 },
      { q: "Which finger presses the Spacebar?", opts: ["Index", "Pinky", "Thumb", "Ring"], ans: 2 }
    ]
  },
  {
    slug: "fullstack-web-nextjs",
    title: "Full-Stack Web & Next.js Development",
    group: "Software & AI",
    iconName: "code",
    feePkr: 18000,
    batch: "Q4-2026",
    desc: "Build production React, Next.js App Router, TypeScript, Tailwind CSS, and Supabase Cloud web applications.",
    modules: ["Modern HTML5, CSS3 & Tailwind Design", "TypeScript & React 19 State Architecture", "Next.js App Router & Server Actions", "Supabase PostgreSQL Auth & RLS Security", "Vercel CI/CD Deployment & Capstone Project"],
    quiz: [
      { q: "Which file defines the UI for a route in Next.js App Router?", opts: ["index.html", "page.tsx", "route.css", "main.js"], ans: 1 },
      { q: "What does RLS stand for in Supabase PostgreSQL?", opts: ["Real-time Live Sync", "Row Level Security", "Remote Login System", "Rapid Link Storage"], ans: 1 },
      { q: "Which React hook manages local state?", opts: ["useFetch", "useState", "useRoute", "useStyle"], ans: 1 },
      { q: "Which HTTP status indicates a created resource?", opts: ["200", "201", "404", "500"], ans: 1 },
      { q: "Where should secret keys live in Vercel?", opts: ["public/", "JSX", "Environment Variables", "README.md"], ans: 2 }
    ]
  },
  {
    slug: "ai-engineering-automation",
    title: "AI Engineering, Prompting & Workflow Automation",
    group: "Software & AI",
    iconName: "cpu",
    feePkr: 20000,
    batch: "Q4-2026",
    desc: "Master LLM integration, structured prompting, RAG pipelines, AI agents, and business workflow automation.",
    modules: ["LLM Architecture & Structured Prompting", "Gemini & OpenAI API Integration", "RAG Vector Databases & Search", "Python Business Automations", "Autonomous AI Agent Capstone"],
    quiz: [
      { q: "What does RAG stand for?", opts: ["Rapid API Gateway", "Retrieval-Augmented Generation", "Random Access Graph", "Recursive Agent Grid"], ans: 1 },
      { q: "Purpose of embeddings in RAG?", opts: ["Compress PNG", "Convert text to semantic vectors", "Hash passwords", "Minify CSS"], ans: 1 },
      { q: "Parameter controlling LLM creativity?", opts: ["Temperature", "Latency", "Bandwidth", "Resolution"], ans: 0 },
      { q: "Why use system instructions?", opts: ["Slow output", "Enforce role, rules & structure", "Increase cost", "Disable JSON"], ans: 1 },
      { q: "What is LLM hallucination?", opts: ["Fast tokens", "Confidently generating ungrounded facts", "Dark mode", "Calling an API"], ans: 1 }
    ]
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development (React Native & Flutter)",
    group: "Software & AI",
    iconName: "smartphone",
    feePkr: 18000,
    batch: "Q1-2027",
    desc: "Build cross-platform iOS & Android apps with native animations, push notifications, and cloud APIs.",
    modules: ["Cross-Platform Architecture", "Navigation & Tab Systems", "Supabase Realtime Integration", "Camera, Storage & Push Notifications", "Play Store & App Store Publishing"],
    quiz: [
      { q: "Language used for Flutter?", opts: ["Swift", "Dart", "Ruby", "PHP"], ans: 1 },
      { q: "Main benefit of React Native / Flutter?", opts: ["Single codebase for iOS & Android", "No internet ever", "Desktop only", "Zero UI"], ans: 0 },
      { q: "Google Play Store upload format?", opts: [".exe", ".aab", ".docx", ".psd"], ans: 1 },
      { q: "Efficient list component in React Native?", opts: ["FlatList", "StaticBox", "DivTag", "TableRow"], ans: 0 },
      { q: "What does Hot Reload do?", opts: ["Reboots phone", "Updates UI instantly preserving state", "Deletes DB", "Formats disk"], ans: 1 }
    ]
  },
  {
    slug: "uiux-graphic-design",
    title: "UI/UX & Graphic Design (Figma & Brand Identity)",
    group: "Design & Growth",
    iconName: "palette",
    feePkr: 14000,
    batch: "Q4-2026",
    desc: "Design modern SaaS interfaces, iOS Liquid Glass design systems, corporate logos, and print brand kits.",
    modules: ["Typography & Visual Hierarchy", "Figma Auto-Layout & Components", "Prototyping & Usability Testing", "Corporate Logo & Print Identity", "Client Handoff & Portfolio"],
    quiz: [
      { q: "Figma feature for responsive spacing?", opts: ["Auto Layout", "Magic Eraser", "Flatten", "Rasterize"], ans: 0 },
      { q: "Standard color model for print?", opts: ["RGB", "CMYK", "HSL", "Hex"], ans: 1 },
      { q: "Why SVG for logos?", opts: ["Larger size", "Infinite scaling without blur", "B&W only", "Read-only"], ans: 1 },
      { q: "What does WCAG contrast ensure?", opts: ["Fast Wi-Fi", "Accessible readable text", "More video", "Low RAM"], ans: 1 },
      { q: "What is a wireframe?", opts: ["3D render", "Low-fidelity screen blueprint", "SQL table", "Trailer"], ans: 1 }
    ]
  },
  {
    slug: "digital-marketing-seo",
    title: "Digital Marketing, Meta/Google Ads & SEO",
    group: "Design & Growth",
    iconName: "trending",
    feePkr: 12000,
    batch: "Q4-2026",
    desc: "Master Technical SEO, Meta & Google Ads funnels, conversion tracking, and ROI-driven campaigns.",
    modules: ["SEO & Keyword Strategy", "Technical SEO & Core Web Vitals", "Meta Ads & Retargeting", "Google Search Ads & Pixels", "Analytics & ROAS Reporting"],
    quiz: [
      { q: "What does CTR stand for?", opts: ["Cost To Rank", "Click-Through Rate", "Client Target Ratio", "Content Time Rule"], ans: 1 },
      { q: "Metric for revenue per ad spend?", opts: ["ROAS", "HTML", "DNS", "DPI"], ans: 0 },
      { q: "Goal of Technical SEO?", opts: ["Buy likes", "Clean search engine crawling & indexing", "Send spam", "Change colors"], ans: 1 },
      { q: "What is a Conversion?", opts: ["Page reload", "Desired action like purchase or lead", "404 error", "Banner"], ans: 1 },
      { q: "Why use A/B testing?", opts: ["Compare variants & keep winner", "Pause ads", "Hide metrics", "Slow pages"], ans: 0 }
    ]
  },
  {
    slug: "data-analytics-python",
    title: "Data Analytics, Python & Power BI",
    group: "Cloud, Data & Security",
    iconName: "chart",
    feePkr: 16000,
    batch: "Q1-2027",
    desc: "Clean, analyze, and visualize datasets using Python Pandas, SQL, Advanced Excel, and Power BI.",
    modules: ["Python & Pandas DataFrames", "SQL Joins & Aggregations", "Data Cleaning & EDA", "Power BI Executive Dashboards", "Business Forecasting Capstone"],
    quiz: [
      { q: "Standard Python library for DataFrames?", opts: ["Pandas", "PyGame", "Flask", "Turtle"], ans: 0 },
      { q: "SQL clause filtering grouped rows?", opts: ["WHERE", "HAVING", "ORDER BY", "LIMIT"], ans: 1 },
      { q: "What is DAX used for in Power BI?", opts: ["Photo edit", "Calculated columns & measures", "Hosting", "SMS"], ans: 1 },
      { q: "What does ETL stand for?", opts: ["Edit Type Link", "Extract, Transform, Load", "Export Test Launch", "Encode Track Log"], ans: 1 },
      { q: "Best chart for trends over time?", opts: ["Pie", "Line Chart", "Radar", "Scatter"], ans: 1 }
    ]
  },
  {
    slug: "cloud-computing-devops",
    title: "Cloud Computing & DevOps (GitHub, Vercel & Docker)",
    group: "Cloud, Data & Security",
    iconName: "cloud",
    feePkr: 18000,
    batch: "Q1-2027",
    desc: "Deploy scalable cloud systems with Git workflows, Docker containers, CI/CD pipelines, and SSL.",
    modules: ["Linux CLI, SSH & Git Branching", "Docker Containers & Compose", "GitHub Actions CI/CD", "Vercel, DNS & HTTPS SSL", "Monitoring & Production Scaling"],
    quiz: [
      { q: "What does CI/CD stand for?", opts: ["Cloud Internet", "Continuous Integration / Continuous Deployment", "Code Index", "Client Interface"], ans: 1 },
      { q: "Problem solved by Docker?", opts: ["Slow typing", "Consistent environments across machines", "Logo design", "Tax filing"], ans: 1 },
      { q: "DNS record pointing to IPv4?", opts: ["A Record", "MX Record", "TXT Record", "SRV Record"], ans: 0 },
      { q: "What does HTTPS add?", opts: ["Bigger fonts", "Encrypted TLS/SSL communication", "Free server", "Offline disk"], ans: 1 },
      { q: "Git command to fetch and merge?", opts: ["git init", "git pull", "git status", "git rm"], ans: 1 }
    ]
  },
  {
    slug: "cybersecurity-fundamentals",
    title: "Cybersecurity & Ethical Hacking Fundamentals",
    group: "Cloud, Data & Security",
    iconName: "shield",
    feePkr: 18000,
    batch: "Q1-2027",
    desc: "Network defense, OWASP Top 10 web security, authentication hardening, and ethical audits.",
    modules: ["Networking, TCP/IP & Firewalls", "OWASP Top 10 Vulnerabilities", "Auth, Hashing & Zero-Trust", "Ethical Recon & Audits", "Incident Response & Hardening"],
    quiz: [
      { q: "Prevents SQL Injection?", opts: ["Inline CSS", "Parameterized Queries", "Big monitor", "No HTTPS"], ans: 1 },
      { q: "What does MFA stand for?", opts: ["Main File Access", "Multi-Factor Authentication", "Managed Firewall", "Media Format"], ans: 1 },
      { q: "Fake message tricking users for passwords?", opts: ["Phishing", "Caching", "Indexing", "Compiling"], ans: 0 },
      { q: "Why hash passwords with bcrypt?", opts: ["Save 2 bytes", "Protect credentials if DB leaks", "Visual delay", "Auto-fill"], ans: 1 },
      { q: "Principle of Least Privilege?", opts: ["Everyone admin", "Minimum access needed for role", "No logins", "Shared password"], ans: 1 }
    ]
  },
  {
    slug: "ms-office-freelancing",
    title: "MS Office Automation & Freelancing (Upwork / Fiverr)",
    group: "Typing & Productivity",
    iconName: "briefcase",
    feePkr: 10000,
    batch: "Q4-2026",
    desc: "Corporate Word, Excel dashboards, PowerPoint decks, and international client acquisition.",
    modules: ["Executive MS Word & Proposals", "Excel Formulas & Pivot Dashboards", "Boardroom PowerPoint Decks", "Upwork & Fiverr Optimization", "Client Communication & Pricing"],
    quiz: [
      { q: "Modern flexible Excel lookup?", opts: ["XLOOKUP", "BOLDTEXT", "PRINTROW", "AUTOSAVE"], ans: 0 },
      { q: "Key to winning Upwork proposals?", opts: ["Generic copy-paste", "Address client's exact problem in first 2 lines", "Write 10 pages", "Ignore budget"], ans: 1 },
      { q: "Excel tool summarizing large tables?", opts: ["WordArt", "PivotTable", "Spellcheck", "Page Break"], ans: 1 },
      { q: "Helps Fiverr gigs rank?", opts: ["High response rate, niche keywords & 5-star work", "Hourly edits", "Blank bio", "No images"], ans: 0 },
      { q: "Why use contract milestones?", opts: ["Delay work", "Protect both parties with staged delivery", "Skip invoice", "No scope"], ans: 1 }
    ]
  }
];
