"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function DashboardPreviewSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Dramatic 3D perspective effect based on scroll
  const rotateX = useTransform(scrollYProgress, [0, 0.4, 1], [35, 12, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.4, 1], [0.8, 1, 1.05]);
  const y = useTransform(scrollYProgress, [0, 0.4, 1], [150, 0, -50]);

  return (
    <section id="dashboard" ref={containerRef} className="relative py-40 overflow-hidden bg-background">
      {/* Background glow logic */}
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[1000px] h-[600px] bg-mesh-purple opacity-30 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-4 px-4 py-1.5 text-[11px] font-bold text-accent-cyan uppercase tracking-[0.2em] mb-6"
          >
            <span className="w-8 h-[1px] bg-accent-cyan/50" />
            The Command Center
            <span className="w-8 h-[1px] bg-accent-cyan/50" />
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="font-display text-[clamp(2.5rem,5vw,5rem)] font-black tracking-[-0.03em] leading-[0.9] text-text-primary uppercase"
          >
            Control every <br />
            <span className="gradient-text-cyan">variable of growth.</span>
          </motion.h2>
        </div>

        {/* 3D Dashboard Frame */}
        <div className="relative w-full aspect-[16/10] md:aspect-[16/9] mt-24" style={{ perspective: "2500px" }}>
          <motion.div
            style={{ rotateX, scale, y }}
            className="absolute inset-0 w-full h-full rounded-2xl md:rounded-3xl border border-white/10 glass-strong shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Window Chrome */}
            <div className="flex items-center px-6 py-4 bg-white/[0.03] border-b border-white/[0.06]">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-white/20" />
                <div className="w-3 h-3 rounded-full bg-white/20" />
                <div className="w-3 h-3 rounded-full bg-white/20" />
              </div>
              <div className="mx-auto flex items-center gap-2 px-8 py-1.5 rounded-full bg-white/[0.05] border border-white/5">
                <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
                <span className="text-[11px] font-mono text-text-muted">fixyourui.app/dashboard/acme-corp</span>
              </div>
            </div>

            {/* Simulated UI inside */}
            <div className="flex-1 p-6 md:p-10 flex flex-col md:flex-row gap-8 bg-[#090b10]/50">
              {/* Sidebar */}
              <div className="hidden md:flex flex-col gap-6 w-64 flex-shrink-0">
                <div className="h-10 w-32 bg-white/10 rounded-lg" />
                <div className="space-y-3 mt-4">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className={`h-8 rounded-lg ${i === 1 ? 'bg-accent-purple/20 border border-accent-purple/30' : 'bg-white/5'}`} />
                  ))}
                </div>
              </div>

              {/* Main Content Area */}
              <div className="flex-1 flex flex-col gap-6">
                {/* Stats Row */}
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { c: 'accent-cyan', w: 'w-16' }, 
                    { c: 'accent-purple', w: 'w-20' }, 
                    { c: 'accent-orange', w: 'w-12' }
                  ].map((s, i) => (
                    <div key={i} className="glass rounded-xl p-5 border border-white/5">
                      <div className="h-4 w-12 bg-white/10 rounded mb-4" />
                      <div className={`h-8 ${s.w} bg-${s.c} rounded animate-pulse`} />
                    </div>
                  ))}
                </div>

                {/* Graph Area */}
                <div className="flex-1 glass rounded-xl border border-white/5 p-6 flex flex-col">
                  <div className="h-6 w-48 bg-white/10 rounded mb-8" />
                  <div className="flex-1 flex items-end gap-3 opacity-50">
                    {[40, 60, 30, 80, 50, 90, 70, 100, 60, 40].map((h, i) => (
                      <div key={i} className="flex-1 bg-gradient-to-t from-accent-purple to-accent-cyan rounded-t-sm" style={{ height: `${h}%` }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Overlay Shine */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
