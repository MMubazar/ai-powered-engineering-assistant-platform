/**
 * Heuristic, deterministic code review used when no AI provider key is configured.
 * It actually scans the submitted source for common issues so the demo feels alive,
 * and is transparently replaced by a real model call the moment a key is set.
 */
export interface MockFinding {
  severity: "critical" | "high" | "medium" | "low";
  category: "security" | "performance" | "bug" | "smell";
  title: string;
  line: number;
  description: string;
  suggestion: string;
}

export interface MockReview {
  score: number;
  summary: string;
  findings: MockFinding[];
  mocked: true;
}

interface Rule {
  test: RegExp;
  finding: Omit<MockFinding, "line">;
}

const RULES: Rule[] = [
  {
    test: /(['"`]\s*SELECT[\s\S]*?['"`]\s*\+|\+\s*\w+\s*\+\s*['"`])/i,
    finding: {
      severity: "critical",
      category: "security",
      title: "Possible SQL injection via string concatenation",
      description: "A SQL string appears to be built by concatenating variables, which allows arbitrary SQL execution.",
      suggestion: "Use parameterized queries / prepared statements instead of string concatenation.",
    },
  },
  {
    test: /\beval\s*\(/,
    finding: {
      severity: "critical",
      category: "security",
      title: "Use of eval()",
      description: "eval executes arbitrary code and is a common RCE vector.",
      suggestion: "Replace eval with explicit parsing or a safe lookup.",
    },
  },
  {
    test: /(api[_-]?key|secret|password|token)\s*[:=]\s*['"][^'"]{6,}['"]/i,
    finding: {
      severity: "high",
      category: "security",
      title: "Hard-coded credential",
      description: "A secret appears to be hard-coded in source, which leaks once committed.",
      suggestion: "Move secrets to environment variables and rotate the exposed value.",
    },
  },
  {
    test: /for\s*\([^)]*\)\s*\{[\s\S]{0,160}?await\s+\w+\(/,
    finding: {
      severity: "high",
      category: "performance",
      title: "Awaiting inside a loop (possible N+1)",
      description: "Awaiting a call per iteration serializes I/O and often signals an N+1 query pattern.",
      suggestion: "Batch the work and await once with Promise.all or a single bulk query.",
    },
  },
  {
    test: /\bvar\s+\w+/,
    finding: {
      severity: "low",
      category: "smell",
      title: "Use of var",
      description: "var is function-scoped and hoisted, which leads to subtle bugs.",
      suggestion: "Prefer const, or let when reassignment is required.",
    },
  },
  {
    test: /[^=!<>]==[^=]/,
    finding: {
      severity: "low",
      category: "bug",
      title: "Loose equality (==)",
      description: "== performs type coercion and can produce surprising comparisons.",
      suggestion: "Use strict equality (===) unless coercion is explicitly intended.",
    },
  },
  {
    test: /:\s*any\b/,
    finding: {
      severity: "medium",
      category: "smell",
      title: "Explicit any defeats type safety",
      description: "Typing a value as any opts out of the compiler's checks for that value.",
      suggestion: "Replace any with a precise type, a generic, or unknown + narrowing.",
    },
  },
  {
    test: /console\.(log|debug)\s*\(/,
    finding: {
      severity: "low",
      category: "smell",
      title: "Leftover console statement",
      description: "console.log in production code adds noise and can leak data to logs.",
      suggestion: "Use a structured logger with levels, or remove the statement.",
    },
  },
];

function lineOf(source: string, index: number): number {
  return source.slice(0, index).split("\n").length;
}

export function buildMockReview(source: string, language: string): MockReview {
  const findings: MockFinding[] = [];

  for (const rule of RULES) {
    const match = rule.test.exec(source);
    if (match) findings.push({ ...rule.finding, line: lineOf(source, match.index) });
  }

  // Always return something actionable, even for clean input.
  if (findings.length === 0) {
    findings.push({
      severity: "low",
      category: "smell",
      title: "No obvious issues detected",
      line: 1,
      description: `The submitted ${language} snippet passed the heuristic checks.`,
      suggestion: "Add an AI provider key for a deep semantic review (logic, architecture, edge cases).",
    });
  }

  const weight = { critical: 25, high: 15, medium: 8, low: 3 } as const;
  const penalty = findings.reduce((sum, f) => sum + weight[f.severity], 0);
  const score = Math.max(40, 100 - penalty);

  const criticals = findings.filter((f) => f.severity === "critical").length;
  const summary =
    criticals > 0
      ? `Found ${findings.length} issue(s) including ${criticals} critical security risk(s). Address the critical findings before shipping.`
      : `Found ${findings.length} issue(s). No critical risks — mostly maintainability and style improvements.`;

  return { score, summary, findings, mocked: true };
}

export function buildMockDocs(source: string): { content: string; mocked: true } {
  const firstLine = source.split("\n").find((l) => l.trim().length > 0)?.slice(0, 60) ?? "Project";
  return {
    mocked: true,
    content: `# Generated Documentation\n\n> Auto-generated by DevPilot AI (heuristic mode — add an AI key for full generation).\n\n## Overview\nThis document was produced from the supplied source starting with: \`${firstLine}\`.\n\n## Usage\n\`\`\`bash\nnpm install\nnpm run dev\n\`\`\`\n\n## Notes\nConfigure \`GEMINI_API_KEY\` (or OpenAI/Anthropic) to generate rich, context-aware documentation.`,
  };
}
