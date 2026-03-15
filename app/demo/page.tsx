"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import AuditModal from "@/components/ui/AuditModal";

const tabs = ["Overview", "Issues", "SEO", "Performance", "Accessibility", "Code Fixes"] as const;
type Tab = typeof tabs[number];

// ---- DATA ----
const overviewStats = [
  { label: "Overall Score", value: "34 → 91", delta: "+167%", color: "#22c55e", icon: "◎" },
  { label: "Issues Found", value: "47", delta: "23 critical", color: "#ef4444", icon: "⬡" },
  { label: "Est. Revenue Impact", value: "+$24K/mo", delta: "After fixes", color: "#00d4ff", icon: "◆" },
  { label: "Time to Fix", value: "~4 hours", delta: "With patches", color: "#8b5cf6", icon: "◈" },
];

const issuesList = [
  { id: 1, sev: "critical", cat: "CRO", title: "Primary CTA positioned below fold on mobile", impact: "+18% CVR", effort: "1hr", pages: 1, detail: "Your hero CTA appears at 1,840px scroll depth on 375px viewport. Industry data shows CTAs above fold convert at 3.4x higher rate. Move the CTA button to the first visible viewport on all breakpoints. Patch included." },
  { id: 2, sev: "critical", cat: "Performance", title: "LCP is 4.6s (threshold: 2.5s)", impact: "+12% retention", effort: "2hr", pages: 8, detail: "Largest Contentful Paint is caused by an unoptimized 3.2MB hero image served without WebP format. Apply compression, convert to WebP/AVIF, add width/height attributes to prevent CLS, and implement priority loading." },
  { id: 3, sev: "critical", cat: "SEO", title: "12 pages indexed without meta descriptions", impact: "+15% CTR", effort: "30min", pages: 12, detail: "Meta descriptions directly influence search snippet click-through rates by an average of 5.8%. AI-generated descriptions included for all 12 missing pages. Each is under 155 characters and includes primary keyword." },
  { id: 4, sev: "high", cat: "Accessibility", title: "4 UI elements fail WCAG AA contrast (3.2:1 ratio)", impact: "Compliance risk", effort: "30min", pages: 5, detail: "Affected elements: nav links (#9ca3af on #0f1117 = 3.2:1), footer text (#6b7280 on #090b10 = 2.8:1). WCAG AA requires 4.5:1 for normal text, 3:1 for large text. Replacement color values provided." },
  { id: 5, sev: "high", cat: "SEO", title: "Thin content on 6 blog posts (<300 words)", impact: "+20% rankings", effort: "Variable", pages: 6, detail: "Google's guidance flags sub-300 word pages as thin content, risking deindexing. AI content expansion briefs generated for all 6 posts. Average recommended expansion: 800-1200 words per post." },
  { id: 6, sev: "medium", cat: "Performance", title: "4 render-blocking scripts in <head>", impact: "-0.8s FCP", effort: "1hr", pages: 2, detail: "Scripts identified: analytics.js (48KB), chat-widget.js (120KB), typeform-embed.js (82KB), hotjar.js (34KB). All should be loaded with defer or async attribute. Chat and typeform should be lazy-loaded below fold." },
  { id: 7, sev: "medium", cat: "UX", title: "Contact form shows no inline validation", impact: "-8% form completion", effort: "2hr", pages: 1, detail: "Users can only see errors after form submission. 67% of users abandon forms that show only submit-level errors. Add real-time field validation with inline error messages using native HTML5 constraint validation API." },
  { id: 8, sev: "low", cat: "SEO", title: "3 redirect chains (>2 hops)", impact: "+4% crawl efficiency", effort: "30min", pages: 3, detail: "Chains found: /products → /product → /all-products (2 hops). Each hop dilutes PageRank by ~15%. Update all internal links to point directly to canonical destination URLs. Redirect map provided." },
];

const seoData = {
  keywords: [
    { kw: "saas analytics platform", vol: "12,400", rank: 34, opp: "High", gap: true },
    { kw: "customer retention software", vol: "8,100", rank: 12, opp: "High", gap: false },
    { kw: "churn prediction AI", vol: "3,200", rank: 7, opp: "Medium", gap: false },
    { kw: "product usage analytics", vol: "6,800", rank: 45, opp: "High", gap: true },
    { kw: "user behavior tracking", vol: "22,000", rank: null, opp: "High", gap: true },
  ],
  metadata: [
    { page: "/", title: "ACME Corp — Customer Retention", desc: "Missing", status: "critical" },
    { page: "/pricing", title: "Pricing | ACME", desc: "Generic", status: "high" },
    { page: "/blog/reduce-churn", title: "Reduce Churn Blog Post", desc: "70 chars ✓", status: "ok" },
    { page: "/product", title: "Product Features", desc: "Missing", status: "critical" },
  ],
};

const performanceData = {
  vitals: [
    { name: "LCP", value: "4.6s", status: "poor", target: "< 2.5s", afterFix: "1.4s" },
    { name: "FID", value: "280ms", status: "poor", target: "< 100ms", afterFix: "35ms" },
    { name: "CLS", value: "0.28", status: "poor", target: "< 0.1", afterFix: "0.04" },
    { name: "FCP", value: "2.8s", status: "needs-improvement", target: "< 1.8s", afterFix: "1.1s" },
    { name: "TTFB", value: "890ms", status: "needs-improvement", target: "< 600ms", afterFix: "180ms" },
    { name: "INP", value: "420ms", status: "poor", target: "< 200ms", afterFix: "90ms" },
  ],
  competitors: [
    { name: "YourSite", score: 34, color: "#ef4444" },
    { name: "Competitor A", score: 72, color: "#f59e0b" },
    { name: "Competitor B", score: 85, color: "#22c55e" },
    { name: "Industry Avg", score: 58, color: "#3b82f6" },
  ],
};

const a11yIssues = [
  { rule: "color-contrast", count: 4, impact: "serious", desc: "Elements do not have sufficient color contrast (3.2:1 vs required 4.5:1)" },
  { rule: "image-alt", count: 7, impact: "critical", desc: "Images lack alternative text for screen readers" },
  { rule: "label", count: 3, impact: "critical", desc: "Form inputs are missing associated labels" },
  { rule: "link-name", count: 5, impact: "serious", desc: "Links have ambiguous text: 'Click here', 'Read more'" },
  { rule: "heading-order", count: 2, impact: "moderate", desc: "Heading levels skip from H1 to H3 (missing H2)" },
  { rule: "focus-visible", count: 8, impact: "serious", desc: "Keyboard focus indicator not visible on interactive elements" },
];

const codePatches = [
  {
    title: "Optimize LCP Hero Image",
    file: "components/HeroSection.jsx",
    category: "Performance",
    impact: "-3.2s LCP",
    before: `<img src="/hero.jpg" className="hero-img" />`,
    after: `<Image
  src="/hero.webp"
  alt="Product dashboard showing retention analytics"
  width={1200}
  height={800}
  priority
  quality={85}
  className="hero-img"
/>`,
  },
  {
    title: "Move CTA Above Fold",
    file: "components/Hero.jsx",
    category: "CRO",
    impact: "+18% CVR",
    before: `<section className="hero">
  <p className="hero-desc">{description}</p>
  <div className="trust-logos">...</div>
  <Button>Get Started</Button>  {/* Below fold */}
</section>`,
    after: `<section className="hero">
  <Button className="cta-primary" size="lg">
    Start Free Trial →
  </Button>
  <p className="hero-desc">{description}</p>
  <div className="trust-logos">...</div>
</section>`,
  },
  {
    title: "Fix Meta Descriptions — /pricing",
    file: "app/pricing/page.tsx",
    category: "SEO",
    impact: "+15% CTR",
    before: `export const metadata = {
  title: "Pricing | ACME",
};`,
    after: `export const metadata = {
  title: "ACME Pricing — Retention AI from $49/mo",
  description:
    "Simple, transparent pricing for teams serious about reducing churn. Start free. Scale as you grow. No contracts.",
};`,
  },
];

// ---- HELPERS ----
const sevColor: Record<string, string> = {
  critical: "#ef4444", high: "#f59e0b", medium: "#3b82f6", low: "#6b7280",
};
const vitalColor: Record<string, string> = {
  poor: "#ef4444", "needs-improvement": "#f59e0b", ok: "#22c55e",
};
const impactColor: Record<string, string> = {
  critical: "#ef4444", serious: "#f59e0b", moderate: "#3b82f6", minor: "#6b7280",
};

// ---- TAB CONTENT ----
function OverviewTab() {
  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {overviewStats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass-strong rounded-2xl p-5 border border-white/[0.08]"
          >
            <div className="text-xl mb-3" style={{ color: s.color }}>{s.icon}</div>
            <div className="text-2xl font-black text-text-primary mb-1">{s.value}</div>
            <div className="text-xs text-text-muted">{s.label}</div>
            <div className="text-xs mt-1 font-medium" style={{ color: s.color }}>{s.delta}</div>
          </motion.div>
        ))}
      </div>

      {/* Issue breakdown */}
      <div className="glass rounded-2xl p-6 border border-white/[0.07]">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-semibold text-text-primary">Issue Breakdown</h3>
          <span className="text-xs text-text-muted">47 total</span>
        </div>
        <div className="space-y-3">
          {[
            { sev: "Critical", count: 9, color: "#ef4444" },
            { sev: "High", count: 16, color: "#f59e0b" },
            { sev: "Medium", count: 14, color: "#3b82f6" },
            { sev: "Low", count: 8, color: "#6b7280" },
          ].map((s, i) => (
            <div key={s.sev} className="flex items-center gap-3">
              <div className="w-20 text-xs text-text-muted">{s.sev}</div>
              <div className="flex-1 h-2 bg-white/[0.05] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(s.count / 47) * 100}%` }}
                  transition={{ duration: 1, delay: 0.3 + i * 0.1 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: s.color }}
                />
              </div>
              <div className="w-8 text-xs font-semibold" style={{ color: s.color }}>{s.count}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Audit summary */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="glass rounded-2xl p-5 border border-white/[0.07]">
          <div className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-4">Audit Scope</div>
          {[["Pages crawled", "34"], ["JS rendered", "Yes"], ["Mobile tested", "Yes"], ["Avg. scan depth", "3 levels"], ["Assets analyzed", "284"]].map(([k, v]) => (
            <div key={k} className="flex justify-between text-sm py-2 border-b border-white/[0.04]">
              <span className="text-text-muted">{k}</span>
              <span className="text-text-primary font-medium">{v}</span>
            </div>
          ))}
        </div>
        <div className="glass rounded-2xl p-5 border border-white/[0.07]">
          <div className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-4">Next Actions</div>
          {[
            { action: "Apply LCP image optimization patch", time: "~15 min" },
            { action: "Move CTA above fold", time: "~30 min" },
            { action: "Deploy 12 meta descriptions", time: "~10 min" },
            { action: "Fix color contrast values", time: "~20 min" },
            { action: "Remove render-blocking scripts", time: "~45 min" },
          ].map((a, i) => (
            <div key={i} className="flex items-start gap-3 py-2 border-b border-white/[0.04]">
              <div className="w-5 h-5 rounded-lg bg-accent-cyan/10 text-accent-cyan text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</div>
              <div className="flex-1">
                <div className="text-xs text-text-primary">{a.action}</div>
                <div className="text-[10px] text-text-muted">{a.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function IssuesTab() {
  const [selectedId, setSelectedId] = useState(1);
  const selected = issuesList.find((i) => i.id === selectedId)!;
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div className="space-y-2">
        {issuesList.map((issue) => (
          <motion.button
            key={issue.id}
            onClick={() => setSelectedId(issue.id)}
            whileHover={{ x: 2 }}
            className={`w-full text-left p-4 rounded-xl transition-all border ${selectedId === issue.id ? "bg-white/[0.06] border-white/[0.15]" : "glass border-white/[0.05] hover:border-white/[0.1]"}`}
          >
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5" style={{ backgroundColor: sevColor[issue.sev] }} />
              <div className="flex-1 min-w-0">
                <div className="text-xs font-medium text-text-primary truncate mb-1">{issue.title}</div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ color: sevColor[issue.sev], backgroundColor: `${sevColor[issue.sev]}15` }}>{issue.cat}</span>
                  <span className="text-[10px] text-accent-cyan">{issue.impact}</span>
                </div>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedId}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="glass-strong rounded-2xl p-6 border border-white/[0.1] h-fit sticky top-24"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="text-[10px] px-2 py-0.5 rounded font-semibold capitalize" style={{ color: sevColor[selected.sev], backgroundColor: `${sevColor[selected.sev]}15` }}>{selected.sev}</span>
            <span className="text-[10px] text-text-muted">{selected.cat}</span>
          </div>
          <h4 className="font-semibold text-text-primary mb-4 leading-snug">{selected.title}</h4>
          <div className="grid grid-cols-3 gap-2 mb-4">
            <div className="glass rounded-lg p-3 text-center border border-white/[0.06]">
              <div className="text-xs font-bold text-accent-cyan">{selected.impact}</div>
              <div className="text-[10px] text-text-muted mt-1">Impact</div>
            </div>
            <div className="glass rounded-lg p-3 text-center border border-white/[0.06]">
              <div className="text-xs font-bold text-text-primary">{selected.effort}</div>
              <div className="text-[10px] text-text-muted mt-1">Effort</div>
            </div>
            <div className="glass rounded-lg p-3 text-center border border-white/[0.06]">
              <div className="text-xs font-bold text-text-primary">{selected.pages}</div>
              <div className="text-[10px] text-text-muted mt-1">Pages</div>
            </div>
          </div>
          <div className="text-xs text-text-muted leading-relaxed mb-5 p-3 glass rounded-xl border border-white/[0.06]">{selected.detail}</div>
          <button className="w-full py-2.5 text-xs font-semibold rounded-xl bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan hover:bg-accent-cyan/15 transition-colors">
            View & Apply Patch →
          </button>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function SEOTab() {
  return (
    <div className="space-y-6">
      <div className="glass rounded-2xl p-6 border border-white/[0.07]">
        <h3 className="font-semibold text-text-primary mb-5">Keyword Opportunities</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-[10px] text-text-muted uppercase tracking-wider border-b border-white/[0.06]">
                <th className="text-left pb-3 pr-4">Keyword</th>
                <th className="text-right pb-3 pr-4">Monthly Vol.</th>
                <th className="text-right pb-3 pr-4">Your Rank</th>
                <th className="text-right pb-3 pr-4">Opportunity</th>
                <th className="text-right pb-3">Gap</th>
              </tr>
            </thead>
            <tbody className="space-y-2">
              {seoData.keywords.map((kw, i) => (
                <motion.tr
                  key={kw.kw}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.07 }}
                  className="border-b border-white/[0.04]"
                >
                  <td className="py-3 pr-4 text-text-primary font-medium">{kw.kw}</td>
                  <td className="py-3 pr-4 text-right text-text-muted">{kw.vol}</td>
                  <td className="py-3 pr-4 text-right">
                    {kw.rank ? (
                      <span className={kw.rank < 15 ? "text-green-400" : "text-yellow-400"}>#{kw.rank}</span>
                    ) : (
                      <span className="text-red-400">Not ranking</span>
                    )}
                  </td>
                  <td className="py-3 pr-4 text-right">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${kw.opp === "High" ? "bg-accent-cyan/10 text-accent-cyan" : "bg-yellow-400/10 text-yellow-400"}`}>{kw.opp}</span>
                  </td>
                  <td className="py-3 text-right">
                    {kw.gap && <span className="text-[10px] text-accent-violet">Content brief →</span>}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="glass rounded-2xl p-6 border border-white/[0.07]">
        <h3 className="font-semibold text-text-primary mb-5">Meta Description Status</h3>
        <div className="space-y-3">
          {seoData.metadata.map((m, i) => (
            <motion.div
              key={m.page}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex items-center gap-3 p-3 glass rounded-xl border border-white/[0.06]"
            >
              <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: m.status === "critical" ? "#ef4444" : m.status === "high" ? "#f59e0b" : "#22c55e" }} />
              <div className="flex-1 min-w-0">
                <div className="text-sm text-text-primary font-medium font-mono">{m.page}</div>
                <div className="text-xs text-text-muted">{m.title}</div>
              </div>
              <div className="text-xs text-text-muted">{m.desc}</div>
              {m.status !== "ok" && <button className="text-[10px] text-accent-cyan hover:underline">Apply AI fix</button>}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PerformanceTab() {
  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {performanceData.vitals.map((v, i) => (
          <motion.div
            key={v.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass-strong rounded-2xl p-5 border border-white/[0.08]"
          >
            <div className="flex justify-between items-start mb-3">
              <div className="text-lg font-black text-text-primary">{v.name}</div>
              <span className="text-[10px] px-2 py-0.5 rounded-full capitalize font-medium" style={{ color: vitalColor[v.status], backgroundColor: `${vitalColor[v.status]}15` }}>{v.status.replace("-", " ")}</span>
            </div>
            <div className="text-2xl font-black text-red-400 mb-1">{v.value}</div>
            <div className="text-xs text-text-muted mb-3">Target: {v.target}</div>
            <div className="flex items-center gap-1.5">
              <div className="text-xs text-green-400 font-semibold">After fix: {v.afterFix}</div>
              <div className="text-xs text-green-400">✓</div>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="glass rounded-2xl p-6 border border-white/[0.07]">
        <h3 className="font-semibold text-text-primary mb-5">Competitor Benchmark</h3>
        <div className="space-y-4">
          {performanceData.competitors.map((c, i) => (
            <div key={c.name}>
              <div className="flex justify-between text-sm mb-1.5">
                <span className={c.name === "YourSite" ? "text-text-primary font-semibold" : "text-text-muted"}>{c.name}</span>
                <span className="font-bold" style={{ color: c.color }}>{c.score}</span>
              </div>
              <div className="h-2 bg-white/[0.05] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${c.score}%` }}
                  transition={{ duration: 1, delay: 0.3 + i * 0.1 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: c.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AccessibilityTab() {
  return (
    <div className="space-y-4">
      <div className="glass rounded-2xl p-5 border border-white/[0.07] mb-6">
        <div className="grid grid-cols-3 gap-4 text-center">
          {[{label:"Critical",count:3,c:"#ef4444"},{label:"Serious",count:11,c:"#f59e0b"},{label:"Moderate",count:8,c:"#3b82f6"}].map(s=>(
            <div key={s.label}>
              <div className="text-3xl font-black mb-1" style={{color:s.c}}>{s.count}</div>
              <div className="text-xs text-text-muted">{s.label} issues</div>
            </div>
          ))}
        </div>
      </div>
      {a11yIssues.map((issue, i) => (
        <motion.div
          key={issue.rule}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
          className="glass rounded-2xl p-5 border border-white/[0.07]"
        >
          <div className="flex items-start justify-between gap-4 mb-2">
            <div className="flex items-center gap-2.5">
              <div className="w-2 h-2 rounded-full flex-shrink-0 mt-1" style={{ backgroundColor: impactColor[issue.impact] }} />
              <div className="text-sm font-medium text-text-primary font-mono">{issue.rule}</div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold" style={{ color: impactColor[issue.impact] }}>{issue.count} affected</span>
              <span className="text-[10px] px-2 py-0.5 rounded capitalize" style={{ color: impactColor[issue.impact], backgroundColor: `${impactColor[issue.impact]}15` }}>{issue.impact}</span>
            </div>
          </div>
          <div className="text-xs text-text-muted ml-5">{issue.desc}</div>
        </motion.div>
      ))}
    </div>
  );
}

function CodeFixesTab() {
  const [activePatch, setActivePatch] = useState(0);
  const patch = codePatches[activePatch];
  return (
    <div className="grid md:grid-cols-3 gap-4">
      <div className="space-y-2">
        {codePatches.map((p, i) => (
          <motion.button
            key={i}
            onClick={() => setActivePatch(i)}
            whileHover={{ x: 2 }}
            className={`w-full text-left p-4 rounded-xl transition-all border ${activePatch === i ? "bg-white/[0.07] border-accent-cyan/20" : "glass border-white/[0.05] hover:border-white/[0.1]"}`}
          >
            <div className="text-xs font-medium text-text-primary mb-1 truncate">{p.title}</div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-text-muted">{p.file}</span>
            </div>
            <div className="text-[10px] text-accent-cyan mt-1 font-medium">{p.impact}</div>
          </motion.button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={activePatch}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="md:col-span-2 space-y-4"
        >
          <div className="glass-strong rounded-2xl p-5 border border-white/[0.1]">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="font-semibold text-text-primary">{patch.title}</div>
                <div className="text-xs text-text-muted font-mono mt-0.5">{patch.file}</div>
              </div>
              <span className="text-sm font-bold text-accent-cyan">{patch.impact}</span>
            </div>
            <div className="space-y-3">
              <div>
                <div className="text-[10px] text-red-400 uppercase tracking-wider mb-1.5 font-semibold">Before</div>
                <pre className="glass rounded-xl p-4 text-[11px] text-red-300/80 overflow-x-auto font-mono leading-relaxed border border-red-500/10">{patch.before}</pre>
              </div>
              <div>
                <div className="text-[10px] text-green-400 uppercase tracking-wider mb-1.5 font-semibold">After (AI Patch)</div>
                <pre className="glass rounded-xl p-4 text-[11px] text-green-300/90 overflow-x-auto font-mono leading-relaxed border border-green-500/15">{patch.after}</pre>
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button className="flex-1 py-2.5 text-xs font-semibold rounded-xl bg-gradient-to-r from-accent-cyan to-accent-blue text-background">
                Copy Patch
              </button>
              <button className="flex-1 py-2.5 text-xs font-semibold rounded-xl glass border border-white/[0.1] text-text-muted hover:text-text-primary transition-colors">
                Open GitHub PR
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// ---- MAIN COMPONENT ----
export default function DemoPage() {
  const [activeTab, setActiveTab] = useState<Tab>("Overview");
  const [auditModalOpen, setAuditModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <div className="border-b border-white/[0.06] bg-surface/60 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2 text-text-muted hover:text-text-primary transition-colors mr-2">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M10 13L5 8l5-5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-sm hidden sm:block">Back</span>
            </Link>
            <div className="h-5 w-px bg-white/[0.08]" />
            <div>
              <span className="text-sm font-semibold text-text-primary">acme-corp.com</span>
              <span className="text-xs text-text-muted ml-3">Full audit — March 14, 2025</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs text-green-400">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse-slow" />
              <span className="hidden sm:block">Analysis complete</span>
            </div>
            <button
              onClick={() => setAuditModalOpen(true)}
              className="px-4 py-1.5 text-xs rounded-lg bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan font-medium hover:bg-accent-cyan/15 transition-colors"
            >
              Audit New Website
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-7xl mx-auto px-6 flex gap-1 overflow-x-auto pb-0">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap relative transition-colors duration-200 ${activeTab === tab ? "text-text-primary" : "text-text-muted hover:text-text-primary"}`}
            >
              {tab}
              {activeTab === tab && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent-cyan rounded-full"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            {activeTab === "Overview" && <OverviewTab />}
            {activeTab === "Issues" && <IssuesTab />}
            {activeTab === "SEO" && <SEOTab />}
            {activeTab === "Performance" && <PerformanceTab />}
            {activeTab === "Accessibility" && <AccessibilityTab />}
            {activeTab === "Code Fixes" && <CodeFixesTab />}
          </motion.div>
        </AnimatePresence>
      </div>

      <AuditModal 
        isOpen={auditModalOpen} 
        onClose={() => setAuditModalOpen(false)} 
      />
    </div>
  );
}
