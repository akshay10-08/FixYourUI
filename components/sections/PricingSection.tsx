"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Hobby",
    price: { monthly: "$0", annual: "$0" },
    desc: "A single site audit. Start uncovering growth.",
    cta: "Start Free",
    features: [
      "1 site audit per month",
      "Top 10 priority issues",
      "Basic performance score",
    ],
    highlight: false,
    color: "#4b5563",
  },
  {
    name: "Growth",
    price: { monthly: "$49", annual: "$39" },
    desc: "For operators shipping continuously.",
    cta: "Start 14-Day Trial",
    features: [
      "5 sites, unlimited audits",
      "Full priority matrix",
      "AI fix suggestions",
      "Code patch previews",
    ],
    highlight: true,
    color: "#aa55ff", // accent-purple
  },
  {
    name: "Agency",
    price: { monthly: "$199", annual: "$159" },
    desc: "Scale audit capacity for all your clients.",
    cta: "Get Agency Access",
    features: [
      "Unlimited sites",
      "White-label PDF reports",
      "Auto-PR generation",
      "5 team seats",
    ],
    highlight: false,
    color: "#f49438", // accent-orange
  },
];

export default function PricingSection() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="relative py-40 overflow-hidden bg-background border-t border-white/[0.04]">
      {/* Background elements */}
      <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-mesh-purple opacity-20 rounded-[100%] blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-24">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-[11px] font-bold text-accent-cyan uppercase tracking-[0.2em] mb-6 flex items-center gap-4"
            >
              <span className="w-8 h-[1px] bg-accent-cyan/50" />
              Scale your impact
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="font-display text-[clamp(2.5rem,5vw,5rem)] font-black tracking-[-0.03em] leading-[0.9] text-text-primary uppercase"
            >
              SIMPLE PRICING. <br />
              <span className="text-text-muted">SERIOUS RETURN.</span>
            </motion.h2>
          </div>

          {/* Toggle */}
          <div className="flex flex-col items-start gap-3 pt-6 md:pt-0">
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-text-muted">
              Billing Cycle
            </div>
            <div className="flex items-center gap-4 p-2 rounded-full border border-white/5 glass-strong">
              <button
                onClick={() => setAnnual(false)}
                className={`px-6 py-2 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-300 ${!annual ? "bg-white/10 text-white" : "text-text-muted hover:text-white"}`}
              >
                Monthly
              </button>
              <button
                onClick={() => setAnnual(true)}
                className={`px-6 py-2 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-300 ${annual ? "bg-white/10 text-white" : "text-text-muted hover:text-white"}`}
              >
                Annual <span className="text-accent-cyan ml-1">-20%</span>
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className={`relative glass-strong rounded-3xl p-10 flex flex-col justify-between transition-colors duration-500 border ${
                plan.highlight ? "border-accent-purple/30 shadow-glow-purple" : "border-white/[0.04] hover:border-white/[0.15]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="text-sm font-bold uppercase tracking-[0.2em]" style={{ color: plan.highlight ? plan.color : "#a0a0b0" }}>
                    {plan.name}
                  </div>
                </div>
                
                <div className="mb-2">
                  <span className="font-display font-black text-6xl text-text-primary tracking-tighter">
                    {annual ? plan.price.annual : plan.price.monthly}
                  </span>
                  <span className="text-sm text-text-muted ml-2 font-medium">/mo</span>
                </div>
                
                <p className="text-sm text-text-muted mb-8 leading-relaxed">
                  {plan.desc}
                </p>
                
                <div className="space-y-4 mb-10">
                  {plan.features.map(f => (
                    <div key={f} className="flex items-start gap-4 text-sm text-text-muted">
                      <div className="w-1.5 h-1.5 rounded-full mt-2" style={{ backgroundColor: plan.color }} />
                      {f}
                    </div>
                  ))}
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-4 rounded-xl text-xs font-bold uppercase tracking-[0.15em] transition-all duration-300 ${
                  plan.highlight
                    ? "bg-accent-purple text-white shadow-glow-purple hover:bg-white hover:text-background"
                    : "glass border border-white/10 text-text-primary hover:bg-white/10"
                }`}
              >
                {plan.cta}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
