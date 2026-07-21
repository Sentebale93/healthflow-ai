import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Brain,
  Database,
  GitBranch,
  GitFork,
  Network,
  Shield,
  Zap,
} from "lucide-react";

// ─── Nav ────────────────────────────────────────────────────────────────────

function Nav() {
  return (
    <header className="fixed top-0 w-full z-50 nav-blur border-b border-[var(--color-hf-outline-variant)] h-16 flex items-center px-6">
      <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Activity className="size-5 text-[var(--color-hf-primary)]" />
          <span className="font-semibold text-[var(--color-hf-on-surface)] tracking-tight">
            HealthFlow AI
          </span>
        </div>

        {/* Links */}
        <nav className="hidden md:flex gap-8 text-sm text-[var(--color-hf-on-surface-variant)]">
          {["Features", "Agents", "Architecture"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="hover:text-[var(--color-hf-primary)] transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-4">
          <a
            href="#"
            className="hidden md:block text-sm text-[var(--color-hf-on-surface-variant)] hover:text-[var(--color-hf-primary)] transition-colors"
          >
            Log In
          </a>
          <a
            href="/dashboard"
            className="bg-[var(--color-hf-primary)] text-[#1000a9] px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[var(--color-hf-primary-container)] transition-colors"
          >
            View Demo
          </a>
        </div>
      </div>
    </header>
  );
}

// ─── Hero ────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="relative pt-40 pb-32 px-6 flex flex-col items-center text-center overflow-hidden">
      <div className="hero-glow" />

      {/* Badge */}
      <div className="relative z-10 mb-6 inline-flex items-center gap-2 border border-[var(--color-hf-tertiary)]/30 bg-[var(--color-hf-tertiary)]/10 text-[var(--color-hf-tertiary)] px-3 py-1 rounded-full text-xs font-medium">
        <span className="size-1.5 rounded-full bg-[var(--color-hf-tertiary)] animate-pulse-glow" />
        Built for the DataHub Agent Hackathon 2026
      </div>

      <h1 className="relative z-10 max-w-4xl text-5xl md:text-6xl font-semibold leading-tight tracking-tight text-[var(--color-hf-on-surface)] mb-6">
        Turn Healthcare Metadata into{" "}
        <span className="gradient-text">Actionable Intelligence</span>
      </h1>

      <p className="relative z-10 max-w-2xl text-lg text-[var(--color-hf-on-surface-variant)] leading-relaxed mb-10">
        HealthFlow AI uses DataHub and multi-agent AI to detect metadata risks,
        trace lineage, and protect healthcare ML systems before issues reach
        patient care.
      </p>

      <div className="relative z-10 flex flex-col sm:flex-row gap-4">
        <a
          href="/dashboard"
          className="inline-flex items-center gap-2 bg-[var(--color-hf-primary)] text-[#1000a9] px-6 py-3 rounded-lg font-semibold hover:bg-[var(--color-hf-primary-container)] transition-colors shadow-lg"
        >
          View Demo <ArrowRight className="size-4" />
        </a>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-[var(--color-hf-outline-variant)] text-[var(--color-hf-on-surface)] px-6 py-3 rounded-lg hover:bg-[var(--color-hf-surface-high)] transition-colors"
        >
          <GitFork className="size-4" /> Explore GitHub
        </a>
      </div>

      {/* Dashboard preview */}
      <div className="relative z-10 mt-20 w-full max-w-5xl rounded-xl border border-[var(--color-hf-outline-variant)] bg-[var(--color-hf-surface)] p-1 shadow-2xl">
        <div className="rounded-lg bg-[var(--color-hf-navy-light)] p-6 grid grid-cols-3 gap-4">
          {[
            { label: "Datasets Monitored", value: "247", color: "text-[var(--color-hf-primary)]" },
            { label: "Active Alerts", value: "12", color: "text-[var(--color-hf-error)]" },
            { label: "ML Models Protected", value: "38", color: "text-[var(--color-hf-tertiary)]" },
          ].map(({ label, value, color }) => (
            <div
              key={label}
              className="bg-[var(--color-hf-surface)] rounded-lg p-4 border border-[var(--color-hf-outline-variant)]"
            >
              <p className="text-xs text-[var(--color-hf-on-surface-variant)] mb-1">{label}</p>
              <p className={`text-3xl font-semibold ${color}`}>{value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Features ────────────────────────────────────────────────────────────────

const FEATURES = [
  {
    icon: Database,
    title: "Metadata Intelligence",
    description:
      "Connect to DataHub and continuously monitor schema changes, ownership, and dataset health across your entire healthcare data ecosystem.",
  },
  {
    icon: GitBranch,
    title: "Lineage Analysis",
    description:
      "Trace upstream and downstream dependencies to understand exactly which dashboards, pipelines, and ML models are affected by any change.",
  },
  {
    icon: Brain,
    title: "AI-Powered Reasoning",
    description:
      "Google Gemini explains the business impact of every metadata issue in plain language — not just what broke, but why it matters.",
  },
  {
    icon: Shield,
    title: "ML Model Protection",
    description:
      "Detect when schema changes threaten production ML models and get retraining recommendations before predictions degrade.",
  },
  {
    icon: AlertTriangle,
    title: "Risk Assessment",
    description:
      "Every incident is scored Critical, High, Medium, or Low based on patient safety impact, operational risk, and downstream reach.",
  },
  {
    icon: Zap,
    title: "Automated Remediation",
    description:
      "Receive SQL fixes, pipeline corrections, and dbt recommendations. GitHub Issues are created automatically for your engineering team.",
  },
];

function Features() {
  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-semibold text-[var(--color-hf-on-surface)] mb-4">
            Everything your team needs
          </h2>
          <p className="text-[var(--color-hf-on-surface-variant)] max-w-xl mx-auto">
            From detection to remediation — HealthFlow AI covers the full
            incident lifecycle for healthcare data operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="ai-border card-glow rounded-xl bg-[var(--color-hf-surface)] p-6"
            >
              <div className="size-10 rounded-lg bg-[var(--color-hf-primary)]/10 flex items-center justify-center mb-4">
                <Icon className="size-5 text-[var(--color-hf-primary)]" />
              </div>
              <h3 className="font-semibold text-[var(--color-hf-on-surface)] mb-2">{title}</h3>
              <p className="text-sm text-[var(--color-hf-on-surface-variant)] leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Agents ──────────────────────────────────────────────────────────────────

const AGENTS = [
  { name: "Schema Agent", role: "Detects added, removed, and renamed columns" },
  { name: "Lineage Agent", role: "Traces upstream and downstream dependencies" },
  { name: "ML Impact Agent", role: "Identifies affected production models" },
  { name: "Risk Agent", role: "Calculates severity and business impact" },
  { name: "Remediation Agent", role: "Recommends SQL and pipeline fixes" },
  { name: "Reporting Agent", role: "Generates reports and GitHub Issues" },
];

function Agents() {
  return (
    <section id="agents" className="py-24 px-6 bg-[var(--color-hf-navy-light)]">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <div className="inline-flex items-center gap-2 text-[var(--color-hf-primary)] text-xs font-medium uppercase tracking-wider mb-4">
              <Network className="size-4" /> Multi-Agent Architecture
            </div>
            <h2 className="text-4xl font-semibold text-[var(--color-hf-on-surface)] mb-4">
              Six specialized AI agents working in concert
            </h2>
            <p className="text-[var(--color-hf-on-surface-variant)] leading-relaxed mb-8">
              Orchestrated by LangGraph, each agent has a single responsibility.
              Together they deliver a complete picture of every metadata incident
              — from detection to resolution.
            </p>
            <a
              href="/dashboard"
              className="inline-flex items-center gap-2 text-[var(--color-hf-primary)] text-sm font-medium hover:underline"
            >
              See agents in action <ArrowRight className="size-4" />
            </a>
          </div>

          {/* Agent list */}
          <div className="space-y-3">
            {AGENTS.map(({ name, role }, i) => (
              <div
                key={name}
                className="flex items-center gap-4 bg-[var(--color-hf-surface)] border border-[var(--color-hf-outline-variant)] rounded-lg px-4 py-3"
              >
                <span className="size-7 rounded-full bg-[var(--color-hf-primary)]/10 text-[var(--color-hf-primary)] text-xs font-semibold flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <div>
                  <p className="text-sm font-medium text-[var(--color-hf-on-surface)]">{name}</p>
                  <p className="text-xs text-[var(--color-hf-on-surface-variant)]">{role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Architecture ─────────────────────────────────────────────────────────────

const STACK = [
  { layer: "Frontend", tech: "Next.js · TypeScript · Tailwind · shadcn/ui" },
  { layer: "Backend", tech: "FastAPI · Python 3.12 · LangGraph" },
  { layer: "AI Reasoning", tech: "Google Gemini" },
  { layer: "Metadata Platform", tech: "DataHub MCP Server" },
  { layer: "Database", tech: "PostgreSQL" },
];

function Architecture() {
  return (
    <section id="architecture" className="py-24 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-semibold text-[var(--color-hf-on-surface)] mb-4">
          Clean, production-grade architecture
        </h2>
        <p className="text-[var(--color-hf-on-surface-variant)] max-w-xl mx-auto mb-16">
          Built on Clean Architecture principles. DataHub is always the
          authoritative metadata source. Gemini provides the reasoning.
        </p>

        <div className="flex flex-col items-center gap-0 max-w-sm mx-auto">
          {STACK.map(({ layer, tech }, i) => (
            <div key={layer} className="w-full flex flex-col items-center">
              <div className="w-full ai-border rounded-xl bg-[var(--color-hf-surface)] px-6 py-4 text-center">
                <p className="text-xs text-[var(--color-hf-on-surface-variant)] mb-0.5">{layer}</p>
                <p className="text-sm font-medium text-[var(--color-hf-on-surface)]">{tech}</p>
              </div>
              {i < STACK.length - 1 && (
                <div className="w-px h-6 bg-[var(--color-hf-outline-variant)]" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA ─────────────────────────────────────────────────────────────────────

function CTA() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto text-center ai-border rounded-2xl bg-[var(--color-hf-surface)] p-12">
        <h2 className="text-4xl font-semibold text-[var(--color-hf-on-surface)] mb-4">
          Ready to protect your healthcare data?
        </h2>
        <p className="text-[var(--color-hf-on-surface-variant)] mb-8">
          Connect HealthFlow AI to your DataHub instance and get full metadata
          intelligence in minutes.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/dashboard"
            className="inline-flex items-center justify-center gap-2 bg-[var(--color-hf-primary)] text-[#1000a9] px-8 py-3 rounded-lg font-semibold hover:bg-[var(--color-hf-primary-container)] transition-colors"
          >
            View Demo <ArrowRight className="size-4" />
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border border-[var(--color-hf-outline-variant)] text-[var(--color-hf-on-surface)] px-8 py-3 rounded-lg hover:bg-[var(--color-hf-surface-high)] transition-colors"
          >
            <GitFork className="size-4" /> View on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ──────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="border-t border-[var(--color-hf-outline-variant)] bg-[var(--color-hf-navy-light)] py-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <Activity className="size-4 text-[var(--color-hf-primary)]" />
          <span className="font-semibold text-[var(--color-hf-on-surface)] text-sm">
            HealthFlow AI
          </span>
          <span className="text-[var(--color-hf-on-surface-variant)] text-xs ml-2">
            by Sentebale Digital Technologies
          </span>
        </div>

        <div className="flex gap-6 text-xs text-[var(--color-hf-on-surface-variant)]">
          {["Features", "Agents", "Architecture", "GitHub"].map((item) => (
            <a key={item} href="#" className="hover:text-[var(--color-hf-primary)] transition-colors">
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 border border-[var(--color-hf-tertiary)]/20 bg-[var(--color-hf-tertiary)]/10 text-[var(--color-hf-tertiary)] px-3 py-1 rounded-full text-xs">
          <Shield className="size-3" /> Apache 2.0 · Open Source
        </div>
      </div>
    </footer>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function LandingPage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Features />
        <Agents />
        <Architecture />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
