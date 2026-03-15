"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const footerLinks = {
  Product: ["Features", "Dashboard", "Roadmap", "Changelog", "API Docs"],
  Solutions: ["Agencies", "E-Commerce", "SaaS Teams", "Growth Marketers", "Founders"],
  Resources: ["Blog", "Case Studies", "Documentation", "Status", "Compare"],
  Company: ["About", "Careers", "Privacy Policy", "Terms of Service", "Contact"],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] overflow-hidden">
      <div className="absolute inset-0 bg-surface/30" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-5 gap-10 mb-16">
          {/* Brand column */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4 group">
              <div className="relative w-8 h-8">
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-accent-cyan to-accent-violet opacity-90" />
                <div className="absolute inset-[2px] rounded-md bg-background flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M2 4h12M2 8h8M2 12h10" stroke="#00d4ff" strokeWidth="1.5" strokeLinecap="round" />
                    <circle cx="13" cy="12" r="2" fill="#8b5cf6" />
                  </svg>
                </div>
              </div>
              <span className="font-display font-bold text-lg text-text-primary tracking-tight">FixYourUI</span>
            </Link>
            <p className="text-sm text-text-muted leading-relaxed mb-6">
              AI website intelligence platform. Audit, prioritize, and deploy fixes for UX, SEO, performance, and conversions.
            </p>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse-slow" />
              <span className="text-xs text-text-muted">All systems operational</span>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <div className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-4">
                {category}
              </div>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-text-muted hover:text-text-primary transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/[0.06]">
          <div className="text-xs text-text-muted">
            © 2025 FixYourUI, Inc. All rights reserved.
          </div>
          <div className="flex items-center gap-4 text-xs text-text-muted">
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 rounded bg-white/5 flex items-center justify-center text-[8px]">🔒</div>
              SOC 2 Type II
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 rounded bg-white/5 flex items-center justify-center text-[8px]">🌍</div>
              GDPR Compliant
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 rounded bg-white/5 flex items-center justify-center text-[8px]">♿</div>
              WCAG AA
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
