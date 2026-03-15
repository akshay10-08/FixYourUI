"use client";

import { motion } from "framer-motion";
import { useState, useRef, MouseEvent } from "react";

const capabilities = [
  {
    id: "ux",
    title: "UX Intelligence",
    desc: "Detect friction points, broken flows, and cognitive load issues automatically.",
    color: "rgba(170, 85, 255, 1)",
  },
  {
    id: "seo",
    title: "SEO Analysis",
    desc: "AI rewrites meta copy and finds indexing gaps for maximum ranking lift.",
    color: "rgba(244, 148, 56, 1)",
  },
  {
    id: "perf",
    title: "Performance",
    desc: "Real-world Core Web Vitals measurement. Pinpoints JS bloat and LCP roots.",
    color: "rgba(255, 45, 122, 1)",
  },
  {
    id: "a11y",
    title: "Accessibility",
    desc: "WCAG 2.2 AA scanning. Color contrast, ARIA validation, and keyboard traps.",
    color: "rgba(121, 40, 202, 1)",
  },
  {
    id: "cro",
    title: "Conversion Lab",
    desc: "Pinpoints buried value props and checkout friction. Generates A/B hypotheses.",
    color: "rgba(244, 148, 56, 1)",
  },
  {
    id: "auto",
    title: "Auto-Remediation",
    desc: "Generates deployable code patches and PRs for your dev team instantly.",
    color: "rgba(170, 85, 255, 1)",
  },
];

// Interactive Tilt Card
function CapabilityCard({ cap, index }: { cap: typeof capabilities[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Calculate rotation (-10 to 10 degrees)
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    
    setRotation({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotation({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative w-full aspect-square md:aspect-[4/3] rounded-xl cursor-default"
      style={{
        perspective: "1000px",
      }}
    >
      <motion.div
        animate={{
          rotateX: isHovered ? rotation.x : 0,
          rotateY: isHovered ? rotation.y : 0,
          scale: isHovered ? 1.02 : 1,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className="w-full h-full glass-strong border border-white/[0.04] p-8 flex flex-col justify-between"
        style={{
          transformStyle: "preserve-3d",
          boxShadow: isHovered ? `0 20px 40px -20px ${cap.color.replace('1)', '0.15)')}` : 'none'
        }}
      >
        {/* Subtle top color border hint */}
        <div 
          className="absolute top-0 left-0 w-full h-[1px] opacity-30 transition-opacity duration-500" 
          style={{ 
            backgroundColor: cap.color,
            opacity: isHovered ? 0.8 : 0.2
          }}
        />

        <div style={{ transform: "translateZ(30px)" }}>
          <div 
            className="w-10 h-10 rounded-lg flex items-center justify-center mb-6 font-mono text-xs font-bold"
            style={{ 
              backgroundColor: cap.color.replace('1)', '0.1)'),
              color: cap.color,
              border: `1px solid ${cap.color.replace('1)', '0.2)')}` 
            }}
          >
            0{index + 1}
          </div>
          <h3 className="font-display text-2xl font-bold tracking-tight text-text-primary mb-3">
            {cap.title}
          </h3>
        </div>
        
        <p 
          className="text-text-muted text-sm leading-relaxed"
          style={{ transform: "translateZ(20px)" }}
        >
          {cap.desc}
        </p>
      </motion.div>
    </motion.div>
  );
}

export default function CapabilitiesSection() {
  return (
    <section id="capabilities" className="relative py-40 overflow-hidden bg-background border-t border-white/[0.02]">
      {/* Background Gradient Mesh */}
      <div className="absolute inset-0 bg-mesh-purple opacity-20 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/5 text-[10px] font-bold tracking-[0.2em] uppercase text-text-muted mb-8"
          >
            Platform Capabilities
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(2.5rem,5vw,5rem)] leading-[0.9] font-black tracking-[-0.03em] text-text-primary mb-6"
          >
            EVERY DIMENSION. <br />
            <span className="gradient-text-purple">ONE INTELLIGENCE LAYER.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-text-muted max-w-2xl mx-auto leading-relaxed"
          >
            Six purpose-built engines wired into the same priority matrix. Fixes that actually move the needle.
          </motion.p>
        </div>

        {/* CSS 3D Tilt Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((cap, i) => (
            <CapabilityCard key={cap.id} cap={cap} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
