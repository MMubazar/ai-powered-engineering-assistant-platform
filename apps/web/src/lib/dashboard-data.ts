import {
  LayoutDashboard,
  Code2,
  Network,
  FileText,
  ScanLine,
  Globe,
  MessagesSquare,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
}

export const DASHBOARD_NAV: { group: string; items: NavItem[] }[] = [
  {
    group: "Overview",
    items: [{ label: "Dashboard", href: "/dashboard", icon: LayoutDashboard }],
  },
  {
    group: "AI Tools",
    items: [
      { label: "Code Review", href: "/dashboard/code-review", icon: Code2 },
      { label: "Architecture", href: "/dashboard/architecture", icon: Network },
      { label: "Documentation", href: "/dashboard/documentation", icon: FileText },
      { label: "Resume Analyzer", href: "/dashboard/resume", icon: ScanLine },
      { label: "Portfolio", href: "/dashboard/portfolio", icon: Globe },
      { label: "Interview Sim", href: "/dashboard/interview", icon: MessagesSquare, badge: "AI" },
    ],
  },
  {
    group: "Account",
    items: [{ label: "Settings", href: "/dashboard/settings", icon: Settings }],
  },
];

export const OVERVIEW_SCORES = [
  { label: "Code Quality", score: 92, delta: 6 },
  { label: "Security", score: 88, delta: 4 },
  { label: "Architecture", score: 81, delta: -2 },
  { label: "Documentation", score: 74, delta: 11 },
];

export const QUALITY_TREND = [
  { week: "W1", quality: 62, security: 58, coverage: 40 },
  { week: "W2", quality: 65, security: 61, coverage: 44 },
  { week: "W3", quality: 64, security: 66, coverage: 49 },
  { week: "W4", quality: 71, security: 69, coverage: 55 },
  { week: "W5", quality: 75, security: 72, coverage: 60 },
  { week: "W6", quality: 78, security: 76, coverage: 66 },
  { week: "W7", quality: 82, security: 79, coverage: 71 },
  { week: "W8", quality: 85, security: 83, coverage: 75 },
  { week: "W9", quality: 87, security: 85, coverage: 79 },
  { week: "W10", quality: 89, security: 86, coverage: 83 },
  { week: "W11", quality: 91, security: 88, coverage: 86 },
  { week: "W12", quality: 92, security: 88, coverage: 89 },
];

export const ISSUE_BREAKDOWN = [
  { name: "Security", value: 8, color: "#f87171" },
  { name: "Performance", value: 14, color: "#fbbf24" },
  { name: "Code Smell", value: 23, color: "#818cf8" },
  { name: "Style", value: 31, color: "#22d3ee" },
];

export const LANGUAGE_SPLIT = [
  { name: "TypeScript", value: 64, color: "#3178c6" },
  { name: "Python", value: 18, color: "#f7df1e" },
  { name: "Go", value: 12, color: "#00add8" },
  { name: "Other", value: 6, color: "#a78bfa" },
];

export interface Project {
  name: string;
  repo: string;
  language: string;
  quality: number;
  issues: number;
  status: "healthy" | "warning" | "critical";
  lastScan: string;
}

export const PROJECTS: Project[] = [
  { name: "payments-api", repo: "acme/payments-api", language: "TypeScript", quality: 94, issues: 3, status: "healthy", lastScan: "2h ago" },
  { name: "web-dashboard", repo: "acme/web-dashboard", language: "TypeScript", quality: 88, issues: 11, status: "warning", lastScan: "5h ago" },
  { name: "ml-pipeline", repo: "acme/ml-pipeline", language: "Python", quality: 72, issues: 24, status: "warning", lastScan: "1d ago" },
  { name: "auth-service", repo: "acme/auth-service", language: "Go", quality: 61, issues: 38, status: "critical", lastScan: "1d ago" },
  { name: "docs-site", repo: "acme/docs-site", language: "TypeScript", quality: 96, issues: 1, status: "healthy", lastScan: "3d ago" },
];

export const ACTIVITY = [
  { action: "Code review completed", target: "payments-api", time: "2h ago", type: "review" as const },
  { action: "Architecture diagram generated", target: "web-dashboard", time: "5h ago", type: "architecture" as const },
  { action: "12 issues auto-fixed", target: "ml-pipeline", time: "8h ago", type: "fix" as const },
  { action: "Interview session scored 84%", target: "React · Senior", time: "1d ago", type: "interview" as const },
  { action: "README generated & exported", target: "docs-site", time: "2d ago", type: "docs" as const },
];
