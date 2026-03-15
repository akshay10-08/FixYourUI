"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const problems = [
  {
    title: "5+",
    subtitle: "Disconnected Tools",
    desc: "Google Analytics, Lighthouse, Hotjar, SEMrush — each with separate logins, data silos, and no unified priority list.",
  },
  {
    title: "$0",
    subtitle: "Actionable Priority",
    desc: "Reports give you hundreds of issues but no ranked list of what will actually move your revenue or Google rankings.",
  },
  {
    title: "3W",
    subtitle: "Manual Review Cycles",
    desc: "Agencies charge $5K for audits that take 3 weeks. By the time you get results, the site has already changed.",
  },
  {
    title: "0%",
    subtitle: "Implementation Path",
    desc: "Even when you find an issue, you get a PDF report — not a fix. The gap between diagnosis and deployment is massive.",
  },
];

export default function ProblemSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section id="problem" ref={containerRef} className="relative py-40 overflow-hidden bg-background">
      {/* Background Mesh */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-mesh-purple opacity-30 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-32 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[11px] font-bold text-accent-orange uppercase tracking-[0.2em] mb-6 flex items-center gap-4"
          >
            <span className="w-8 h-[1px] bg-accent-orange/50" />
            The Current Reality
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(2.5rem,6vw,5rem)] font-black tracking-[-0.03em] leading-[0.95] text-text-primary"
          >
            GROWTH TEAMS ARE
            <br />
            <span className="text-text-muted">FLYING BLIND.</span>
          </motion.h2>
        </div>

        {/* Data Points Grid */}
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-24">
          {problems.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative group cursor-default"
            >
              {/* Giant Number */}
              <div className="font-display font-black text-[clamp(5rem,12vw,10rem)] leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/10 mb-6 transition-transform duration-500 group-hover:scale-[1.02] origin-left">
                {p.title}
              </div>
              
              <div className="border-t border-white/10 pt-6">
                <div className="font-bold text-lg mb-3 tracking-wide">{p.subtitle}</div>
                <div className="text-text-muted leading-relaxed max-w-sm">
                  {p.desc}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Transition area into the solution */}
        <motion.div 
          style={{ y }}
          className="mt-40 pt-16 border-t border-white/[0.04] text-center"
        >
          <div className="font-display text-3xl font-bold tracking-tight mb-4">
            One engine. One priority list.
          </div>
          <p className="text-text-muted">
            The era of fragmented reports is over.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
