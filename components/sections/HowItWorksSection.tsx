"use client";

import { useRef } from "react";
import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Crawl & Render",
    desc: "Our engine crawls every page, executing JS and loading assets exactly as a real user would. No sampling.",
    color: "accent-purple"
  },
  {
    number: "02",
    title: "Detect & Prioritize",
    desc: "AI ranks issues by revenue impact—not just technical severity. Fix the right things first.",
    color: "accent-orange"
  },
  {
    number: "03",
    title: "Generate Fixes",
    desc: "FixYourUI generates rewritten copy and deployable patches. From audit to implementation in one flow.",
    color: "accent-violet"
  }
];

export default function HowItWorksSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section id="how-it-works" ref={containerRef} className="relative py-40 bg-background overflow-hidden border-t border-white/[0.04]">
      {/* Background elements */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-mesh-orange opacity-20 rounded-full blur-[100px] -translate-y-1/2 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-[11px] font-bold text-accent-purple uppercase tracking-[0.2em] mb-6 flex items-center gap-4"
            >
              <span className="w-8 h-[1px] bg-accent-purple/50" />
              The Intelligence Loop
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(2rem,5vw,4.5rem)] font-black tracking-[-0.03em] leading-[0.95] text-text-primary"
            >
              DIAGNOSIS TO <br />
              <span className="text-text-muted">DEPLOYMENT.</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-text-muted max-w-sm leading-relaxed"
          >
            A continuous cycle—from first crawl to measurable revenue impact, fully automated.
          </motion.p>
        </div>

        {/* Horizontal Steps Grid */}
        <div className="grid md:grid-cols-3 gap-12 lg:gap-20">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="relative group cursor-default"
            >
              {/* Step Number */}
              <div className="font-display font-black text-[clamp(4rem,8vw,8rem)] leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white/20 to-transparent mb-8 transition-transform duration-500 group-hover:-translate-y-2">
                {step.number}
              </div>

              {/* Title & Desc */}
              <div className="border-t border-white/[0.08] pt-6 group-hover:border-white/20 transition-colors duration-500">
                <h3 className="font-bold text-xl mb-4 tracking-wide text-text-primary group-hover:text-white transition-colors">
                  {step.title}
                </h3>
                <p className="text-text-muted leading-relaxed text-sm">
                  {step.desc}
                </p>
              </div>

              {/* Accent Line on hover */}
              <div className="absolute top-[calc(clamp(4rem,8vw,8rem)+1.5rem)] left-0 w-0 h-[1px] bg-gradient-to-r from-accent-purple to-accent-orange group-hover:w-full transition-all duration-700 ease-out" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
