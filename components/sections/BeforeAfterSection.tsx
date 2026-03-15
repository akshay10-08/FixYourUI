"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const metrics = [
  {
    label: "Conversion Rate",
    before: "1.8%",
    after: "4.3%",
    delta: "+139%",
    color: "accent-orange",
  },
  {
    label: "Performance Score",
    before: "34",
    after: "91",
    delta: "+168%",
    color: "accent-purple",
  },
  {
    label: "Organic Traffic",
    before: "4.2K",
    after: "11.8K",
    delta: "+181%",
    color: "accent-cyan",
  },
];

export default function BeforeAfterSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  return (
    <section ref={ref} className="relative py-40 overflow-hidden bg-background border-t border-white/[0.04]">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-glow-orange rounded-full blur-[100px] opacity-10 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-[11px] font-bold text-accent-orange uppercase tracking-[0.2em] mb-6 flex items-center gap-4"
          >
            <span className="w-8 h-[1px] bg-accent-orange/50" />
            Before & After
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="font-display text-[clamp(2.5rem,5vw,5rem)] font-black tracking-[-0.03em] leading-[0.9] text-text-primary uppercase mb-8"
          >
            MEASURE <br />
            <span className="text-text-muted">THE IMPACT.</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-12 lg:gap-20 border-t border-white/[0.06] pt-12">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-6"
            >
              <div className="text-sm font-bold tracking-widest uppercase text-text-muted">
                {m.label}
              </div>

              {/* Before/After display */}
              <div className="flex items-end gap-6">
                <div className="flex flex-col">
                  <span className="text-[10px] text-text-muted uppercase tracking-widest mb-1">Before</span>
                  <span className="font-display font-bold text-4xl text-text-muted/40 line-through decoration-1">
                    {m.before}
                  </span>
                </div>
                
                <div className="w-px h-12 bg-white/10" />
                
                <div className="flex flex-col">
                  <span className="text-[10px] text-text-muted uppercase tracking-widest mb-1">After</span>
                  <span className="font-display font-black text-6xl leading-none text-text-primary">
                    {m.after}
                  </span>
                </div>
              </div>

              {/* Delta line */}
              <div className="pt-6 border-t border-white/5">
                <div className={`text-${m.color} text-sm font-bold tracking-widest`}>
                  {m.delta} UPLIFT
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
