"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import AuditModal from "@/components/ui/AuditModal";

export default function FinalCTASection() {
  const [auditModalOpen, setAuditModalOpen] = useState(false);

  return (
    <section className="relative py-40 overflow-hidden bg-background border-t border-white/[0.04]">
      {/* Background elements */}
      <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-mesh-orange opacity-20 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex flex-col items-center justify-center gap-6 mb-12"
        >
          <div className="w-px h-16 bg-gradient-to-b from-transparent to-accent-orange" />
          <div className="text-[11px] font-bold text-accent-orange uppercase tracking-[0.2em]">
            The intelligent choice
          </div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="font-display text-[clamp(4rem,9vw,9rem)] font-black tracking-[-0.04em] leading-[0.85] text-text-primary uppercase mb-10"
        >
          STOP <br />
          <span className="text-text-muted">GUESSING.</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <button
            onClick={() => setAuditModalOpen(true)}
            className="px-12 py-5 rounded-full font-bold text-sm tracking-[0.15em] uppercase bg-accent-orange text-background hover:bg-white transition-colors duration-300 w-full sm:w-auto text-center shadow-glow-orange"
          >
            Run Free Audit →
          </button>
        </motion.div>
      </div>

      <AuditModal 
        isOpen={auditModalOpen} 
        onClose={() => setAuditModalOpen(false)} 
      />
    </section>
  );
}
