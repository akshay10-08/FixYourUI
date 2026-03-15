"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

interface AuditModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const placeholders = [
  "https://yoursite.com",
  "https://acme-corp.com",
  "https://example.com",
];

export default function AuditModal({ isOpen, onClose }: AuditModalProps) {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [placeholder] = useState(
    placeholders[Math.floor(Math.random() * placeholders.length)]
  );
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Auto-focus input when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setUrl("");
      setError("");
      setLoading(false);
    }
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  // Lock scroll when open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const validate = (val: string) => {
    try {
      const u = new URL(val.startsWith("http") ? val : `https://${val}`);
      return u.hostname.includes(".");
    } catch {
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = url.trim();
    if (!trimmed) { setError("Please enter a URL."); return; }
    if (!validate(trimmed)) { setError("Please enter a valid URL (e.g. https://yoursite.com)"); return; }
    setError("");
    setLoading(true);
    // Simulate analysis delay then navigate to demo
    await new Promise((r) => setTimeout(r, 2000));
    onClose();
    router.push("/demo");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="w-full max-w-lg pointer-events-auto">
              <div className="glass-strong rounded-3xl border border-white/[0.1] shadow-glass overflow-hidden">
                {/* Glow top accent */}
                <div className="h-[2px] bg-gradient-to-r from-transparent via-accent-cyan to-transparent opacity-80" />

                <div className="p-8">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-cyan/10 border border-accent-cyan/20 text-xs font-medium text-accent-cyan mb-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse-slow" />
                        Free Audit — No account needed
                      </div>
                      <h2 className="font-display text-2xl font-black tracking-tight text-text-primary">
                        Enter your website URL
                      </h2>
                      <p className="text-text-muted text-sm mt-1.5">
                        We&apos;ll crawl, render, and analyze your site across UX, SEO,
                        performance, and conversions in seconds.
                      </p>
                    </div>
                    <button
                      onClick={onClose}
                      className="text-text-muted hover:text-text-primary transition-colors p-1 rounded-lg hover:bg-white/[0.06] ml-4 flex-shrink-0"
                      aria-label="Close"
                    >
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                        <path d="M4 4l10 10M14 4L4 14" />
                      </svg>
                    </button>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit}>
                    <div className="relative mb-3">
                      {/* URL icon */}
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                          <path d="M6.5 9.5a3.5 3.5 0 005 0l2-2a3.5 3.5 0 00-5-5L7.5 3.5" />
                          <path d="M9.5 6.5a3.5 3.5 0 00-5 0l-2 2a3.5 3.5 0 005 5l.5-.5" />
                        </svg>
                      </div>

                      <input
                        ref={inputRef}
                        type="text"
                        value={url}
                        onChange={(e) => { setUrl(e.target.value); setError(""); }}
                        placeholder={placeholder}
                        disabled={loading}
                        className="w-full pl-11 pr-4 py-4 rounded-xl bg-white/[0.05] border border-white/[0.1] text-text-primary placeholder:text-text-muted text-sm focus:outline-none focus:border-accent-cyan/50 focus:bg-white/[0.07] transition-all duration-200 disabled:opacity-50"
                      />

                      {/* Loading spinner inside input */}
                      {loading && (
                        <div className="absolute right-4 top-1/2 -translate-y-1/2">
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-4 h-4 border-2 border-accent-cyan/30 border-t-accent-cyan rounded-full"
                          />
                        </div>
                      )}
                    </div>

                    {/* Error message */}
                    <AnimatePresence>
                      {error && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="text-xs text-red-400 mb-3 flex items-center gap-1.5"
                        >
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                            <circle cx="6" cy="6" r="6" opacity="0.2" />
                            <path d="M6 3.5v3M6 8.5v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                          </svg>
                          {error}
                        </motion.p>
                      )}
                    </AnimatePresence>

                    {/* Loading state message */}
                    <AnimatePresence>
                      {loading && (
                        <motion.div
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-2 text-xs text-accent-cyan mb-4"
                        >
                          <motion.span
                            animate={{ opacity: [0.4, 1, 0.4] }}
                            transition={{ duration: 1.2, repeat: Infinity }}
                          >
                            Initializing audit engine…
                          </motion.span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <motion.button
                      type="submit"
                      disabled={loading}
                      whileHover={!loading ? { scale: 1.02 } : {}}
                      whileTap={!loading ? { scale: 0.98 } : {}}
                      className="w-full py-4 rounded-xl font-bold text-sm bg-gradient-to-r from-accent-cyan to-accent-blue text-background hover:shadow-glow-cyan transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {loading ? "Analyzing your site…" : "Run Free Audit →"}
                    </motion.button>
                  </form>

                  {/* What we check */}
                  <div className="mt-6 pt-5 border-t border-white/[0.06]">
                    <div className="text-[10px] text-text-muted uppercase tracking-widest mb-3">
                      What we analyze
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { label: "UX & Friction", color: "#00d4ff" },
                        { label: "SEO", color: "#8b5cf6" },
                        { label: "Performance", color: "#f59e0b" },
                        { label: "Accessibility", color: "#22c55e" },
                        { label: "Conversions", color: "#ec4899" },
                        { label: "Code Quality", color: "#3b82f6" },
                      ].map((t) => (
                        <span
                          key={t.label}
                          className="px-2.5 py-1 rounded-lg text-[11px] font-medium"
                          style={{
                            backgroundColor: `${t.color}12`,
                            border: `1px solid ${t.color}25`,
                            color: t.color,
                          }}
                        >
                          {t.label}
                        </span>
                      ))}
                    </div>
                    <p className="text-[11px] text-text-muted mt-3">
                      No account required. Results ready in ~30 seconds.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
