import {
  Code2,
  Network,
  FileText,
  ScanLine,
  Globe,
  MessagesSquare,
  type LucideIcon,
} from "lucide-react";

export interface Feature {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  gradient: string;
  bullets: string[];
}

export const FEATURES: Feature[] = [
  {
    slug: "code-review",
    title: "AI Code Review",
    tagline: "Ship with confidence",
    description:
      "Connect a repo, upload a ZIP, or paste code. DevPilot surfaces bugs, security holes, code smells and performance issues with one-click fixes.",
    icon: Code2,
    gradient: "from-brand-500 to-violet-500",
    bullets: ["Bug & logic detection", "Security vulnerability scan", "Code smell + complexity", "Performance hotspots"],
  },
  {
    slug: "architecture",
    title: "Architecture Analyzer",
    tagline: "See the whole system",
    description:
      "Reverse-engineer system design from your codebase — component flow, database relations and API structure rendered as live diagrams.",
    icon: Network,
    gradient: "from-violet-500 to-fuchsia-500",
    bullets: ["System design map", "Component flow graph", "DB relations (ERD)", "API surface review"],
  },
  {
    slug: "documentation",
    title: "Documentation Generator",
    tagline: "Docs that write themselves",
    description:
      "Generate polished READMEs, API references and technical docs from source — export to Markdown, PDF or push straight to your repo.",
    icon: FileText,
    gradient: "from-cyan-500 to-sky-500",
    bullets: ["README generation", "OpenAPI / API docs", "Architecture decision records", "Markdown / PDF export"],
  },
  {
    slug: "resume",
    title: "Resume Analyzer",
    tagline: "Beat the ATS",
    description:
      "Upload your resume for an instant ATS score, missing-skills analysis, line-level improvements and tailored career suggestions.",
    icon: ScanLine,
    gradient: "from-emerald-500 to-teal-500",
    bullets: ["ATS compatibility score", "Missing skills gap", "Bullet rewrites", "Career path guidance"],
  },
  {
    slug: "portfolio",
    title: "Portfolio Analyzer",
    tagline: "Make recruiters stop scrolling",
    description:
      "Audit your portfolio site, GitHub and LinkedIn together. Get a presence score and a prioritized list of high-impact improvements.",
    icon: Globe,
    gradient: "from-amber-500 to-orange-500",
    bullets: ["Portfolio site audit", "GitHub profile review", "LinkedIn optimization", "Personal brand score"],
  },
  {
    slug: "interview",
    title: "AI Interview Simulator",
    tagline: "Practice like it's real",
    description:
      "Pick a stack and run a realistic technical interview. DevPilot scores your answers, flags weak areas and builds a learning path.",
    icon: MessagesSquare,
    gradient: "from-rose-500 to-pink-500",
    bullets: ["Role-based mock interviews", "Real-time scoring", "Weak-area detection", "Personalized study plan"],
  },
];

export const WORKFLOW_STEPS = [
  { title: "Upload Project", desc: "Repo, ZIP, or paste source", icon: "upload" },
  { title: "AI Analysis", desc: "Multi-model deep scan", icon: "scan" },
  { title: "Architecture Review", desc: "System design extracted", icon: "network" },
  { title: "Optimization", desc: "Prioritized suggestions", icon: "sparkles" },
  { title: "Improved Software", desc: "Ship better, faster", icon: "rocket" },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "DevPilot flagged a race condition our CI missed for months. The architecture map alone replaced a week of onboarding docs.",
    name: "Sarah Chen",
    role: "Staff Engineer, Vercel",
    avatar: "SC",
  },
  {
    quote:
      "I went from 4 rejections to 3 offers. The interview simulator is uncannily close to the real Big Tech loops.",
    name: "Marcus Rodriguez",
    role: "SWE II, ex-Stripe",
    avatar: "MR",
  },
  {
    quote:
      "We run every PR through DevPilot before human review. Our review time dropped 40% and prod incidents are down.",
    name: "Aisha Patel",
    role: "Eng Manager, Linear",
    avatar: "AP",
  },
  {
    quote:
      "The resume analyzer found 11 ATS issues my $400 'professional' rewrite missed. Got the callback in 3 days.",
    name: "David Kim",
    role: "Full Stack Dev",
    avatar: "DK",
  },
  {
    quote:
      "Generated our entire public API docs in 20 minutes. It read our NestJS decorators better than we documented them.",
    name: "Elena Volkova",
    role: "CTO, Seedstage AI",
    avatar: "EV",
  },
  {
    quote:
      "It's like having a principal engineer review every line at 3am. The fix suggestions are actually mergeable.",
    name: "Tom Becker",
    role: "Indie Hacker",
    avatar: "TB",
  },
];

export const PRICING = [
  {
    name: "Hobby",
    price: 0,
    period: "forever",
    description: "For side-projects and getting started.",
    features: ["5 analyses / month", "AI Code Review", "Resume Analyzer", "Community support"],
    cta: "Start Free",
    popular: false,
  },
  {
    name: "Pro",
    price: 24,
    period: "month",
    description: "For developers leveling up their craft.",
    features: [
      "Unlimited analyses",
      "All 6 AI tools",
      "Architecture diagrams",
      "Interview simulator",
      "Priority AI models",
      "Export to PDF / repo",
    ],
    cta: "Start 14-day trial",
    popular: true,
  },
  {
    name: "Team",
    price: 79,
    period: "month",
    description: "For teams shipping production software.",
    features: [
      "Everything in Pro",
      "5 seats included",
      "Shared workspace",
      "CI/CD integration",
      "SSO & audit logs",
      "Dedicated support",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export const FAQS = [
  {
    q: "How does DevPilot analyze my code?",
    a: "We combine static analysis with frontier LLMs (Gemini, GPT and Claude). Your code is parsed into an AST, chunked semantically, and reviewed by the model best-suited to each task — security, architecture, or docs.",
  },
  {
    q: "Is my source code stored or used for training?",
    a: "No. Code is processed in-memory for the duration of an analysis and never used to train models. Repositories are accessed over read-only scoped tokens and purged after your report is generated.",
  },
  {
    q: "Which languages and frameworks are supported?",
    a: "TypeScript, JavaScript, Python, Go, Java, Rust and more. Framework-aware reviews ship for React, Next.js, NestJS, Angular and Node — with the rest covered by general analysis.",
  },
  {
    q: "Can I connect private GitHub repositories?",
    a: "Yes. Install the DevPilot GitHub App and grant access to specific repos. We only request read access and you can revoke it any time.",
  },
  {
    q: "How accurate is the interview simulator?",
    a: "It's modeled on real loops from FAANG and top startups, with role-calibrated rubrics. You get per-answer scoring, weak-area detection and a study path — not just a transcript.",
  },
  {
    q: "Do you offer a free plan?",
    a: "Yes — the Hobby plan is free forever with 5 analyses per month. Pro unlocks unlimited usage and all six tools with a 14-day trial, no card required.",
  },
];

export const STATS = [
  { value: 2_400_000, label: "Lines analyzed", suffix: "+" },
  { value: 18_500, label: "Developers", suffix: "+" },
  { value: 94, label: "Avg. quality lift", suffix: "%" },
  { value: 4.9, label: "User rating", decimals: 1 },
];
