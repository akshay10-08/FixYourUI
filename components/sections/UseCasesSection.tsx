"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const audiences = [
  {
    id: "founders",
    title: "Founders",
    tagline: "Build with data, not guesswork.",
    desc: "Skip the agency audit. Get a complete picture of what's holding back your MVP — UX, SEO, performance — in minutes. Prioritize your roadmap.",
    color: "#aa55ff", // accent-purple
  },
  {
    id: "growth",
    title: "Growth Teams",
    tagline: "Stop arguing about priorities.",
    desc: "Impact-ranked issue lists give your entire growth team a shared source of truth. Know exactly which fixes will move ROAS and retention.",
    color: "#f49438", // accent-orange
  },
  {
    id: "agencies",
    title: "Agencies",
    tagline: "Scale audit capacity 10x.",
    desc: "Run comprehensive audits for every client in minutes, not weeks. Package results into branded reports. Win retainers with proof of ROI.",
    color: "#ff2d7a", // accent-pink
  },
];

export default function UseCasesSection() {
  const [active, setActive] = useState("founders");
  const current = audiences.find((a) => a.id === active)!;

  return (
    <section id="use-cases" className="relative py-40 overflow-hidden bg-background border-t border-white/[0.04]">
      {/* Glow effect based on active tab background */}
      <div 
        className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full blur-[150px] opacity-10 transition-colors duration-1000 pointer-events-none" 
        style={{ backgroundColor: current.color }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="mb-24 flex flex-col md:flex-row justify-between items-start gap-12">
          {/* Header */}
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-[11px] font-bold text-accent-cyan uppercase tracking-[0.2em] mb-6 flex items-center gap-4"
            >
              <span className="w-8 h-[1px] bg-accent-cyan/50" />
              Built for builders
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="font-display text-[clamp(2.5rem,5vw,5rem)] font-black tracking-[-0.03em] leading-[0.9] text-text-primary uppercase"
            >
              ONE ENGINE. <br />
              <span className="text-text-muted">EVERY TEAM.</span>
            </motion.h2>
          </div>

          {/* Minimalist Tab Selectors */}
          <div className="flex flex-col gap-4">
            {audiences.map((a) => (
              <button
                key={a.id}
                onClick={() => setActive(a.id)}
                className="group flex flex-col items-start"
              >
                <div 
                  className={`font-bold text-sm tracking-[0.15em] uppercase transition-colors duration-300 ${
                    active === a.id ? "text-text-primary" : "text-text-muted group-hover:text-white/70"
                  }`}
                >
                  {a.title}
                </div>
                {/* Underline indicator */}
                <div 
                  className={`h-[2px] mt-2 transition-all duration-300 ${active === a.id ? "w-full" : "w-0 group-hover:w-1/2"}`}
                  style={{ backgroundColor: a.color }}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Content Display */}
        <div className="relative min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.98, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.02, filter: "blur(10px)" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <div 
                className="w-full h-full p-12 md:p-20 rounded-3xl border border-white/[0.04] flex flex-col justify-center"
                style={{
                  background: `linear-gradient(135deg, ${current.color}05, transparent)`
                }}
              >
                <h3 className="font-display font-black text-[clamp(2rem,4vw,4rem)] tracking-[-0.02em] leading-[0.95] text-text-primary mb-8 max-w-3xl">
                  {current.tagline}
                </h3>
                <p className="text-xl text-text-muted max-w-2xl leading-relaxed font-medium">
                  {current.desc}
                </p>

                <div className="mt-12 flex gap-4 border-t border-white/[0.06] pt-12">
                  <span className="text-[11px] font-bold tracking-widest uppercase text-text-muted">
                    Learn More →
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
