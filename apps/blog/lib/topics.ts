export type Topic = {
  slug: string;
  name: string;
  dek: string;
  /** Meta description: the dek is a tagline, too short for a results page. */
  description: string;
};

export const topics: Topic[] = [
  {
    slug: "performance",
    name: "Web Performance",
    dek: "Measuring what users actually feel, and cutting what they never needed.",
    description:
      "Articles on web performance: measuring Core Web Vitals in the field, profiling what users actually feel, and cutting the code they never needed.",
  },
  {
    slug: "javascript",
    name: "JavaScript",
    dek: "Browser APIs, event handling, observers, framework-agnostic patterns.",
    description:
      "Articles on JavaScript in the browser: DOM APIs, event handling, observers and small framework-agnostic patterns that hold up in production.",
  },
  {
    slug: "css",
    name: "CSS",
    dek: "Custom properties, positioning, Baseline and interoperability.",
    description:
      "Articles on modern CSS: custom properties, anchor positioning, text-box-trim, if(), and when Baseline says a feature is safe to ship.",
  },
  {
    slug: "react-native",
    name: "React Native & Expo",
    dek: "Shipping native apps with a web developer's toolchain, and where the two stop behaving the same.",
    description:
      "Articles on React Native and Expo for web developers: the new architecture, Expo Router, testing, OTA updates and sharing code with Next.js.",
  },
  {
    slug: "engineering-management",
    name: "Engineering Management",
    dek: "Estimation, scoping, team process.",
    description:
      "Articles on engineering management: estimation, scoping, sprint planning, growing junior engineers and leading a team through AI adoption.",
  },
  {
    slug: "staff-engineering",
    name: "Staff Engineering",
    dek: "Technical direction, cross-team leverage, the work beyond a single codebase.",
    description:
      "Articles on staff engineering: technical direction, monorepos, code review, patch policy and the cross-team work beyond a single codebase.",
  },
  {
    slug: "ai",
    name: "AI",
    dek: "Agentic coding, review practices, and how AI is reshaping the day-to-day of building software.",
    description:
      "Articles on AI-assisted engineering: coding agents, reviewing agent-written code, cost and effort controls, and how the job changes with them.",
  },
  {
    slug: "security",
    name: "Security",
    dek: "Supply chain risk, dependency trust, and the vulnerabilities that actually reach production.",
    description:
      "Articles on frontend security: npm supply chain attacks, trusted publishing, dependency trust and the vulnerabilities that reach production.",
  },
];

export function getTopicBySlug(slug: string): Topic | undefined {
  return topics.find((topic) => topic.slug === slug);
}
