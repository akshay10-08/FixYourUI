"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

export default function HTMLOverlays({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  // We divide the scroll into 7 segments (0 to 6)
  // 0.00 - 0.14: Hero
  // 0.14 - 0.28: Access
  // 0.28 - 0.42: Onboarding
  // 0.42 - 0.57: Compliant
  // 0.57 - 0.71: Trusted
  // 0.71 - 0.85: Updates
  // 0.85 - 1.00: Footer

  // Opacities for each section based on exact scroll percentages
  const heroOpacity = useTransform(scrollYProgress, [0, 0.08, 0.12], [1, 1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.12], [0, -100]);

  const accessOpacity = useTransform(scrollYProgress, [0.12, 0.18, 0.24, 0.28], [0, 1, 1, 0]);
  const accessY = useTransform(scrollYProgress, [0.12, 0.18, 0.24, 0.28], [100, 0, 0, -100]);

  const onboardOpacity = useTransform(scrollYProgress, [0.28, 0.32, 0.38, 0.42], [0, 1, 1, 0]);
  const onboardY = useTransform(scrollYProgress, [0.28, 0.32, 0.38, 0.42], [100, 0, 0, -100]);

  const compliantOpacity = useTransform(scrollYProgress, [0.42, 0.48, 0.54, 0.57], [0, 1, 1, 0]);
  const compliantY = useTransform(scrollYProgress, [0.42, 0.48, 0.54, 0.57], [100, 0, 0, -100]);

  const trustedOpacity = useTransform(scrollYProgress, [0.57, 0.62, 0.68, 0.71], [0, 1, 1, 0]);
  const trustedY = useTransform(scrollYProgress, [0.57, 0.62, 0.68, 0.71], [100, 0, 0, -100]);

  const updatesOpacity = useTransform(scrollYProgress, [0.72, 0.76, 0.83, 0.85], [0, 1, 1, 0]);
  const updatesY = useTransform(scrollYProgress, [0.72, 0.76, 0.83, 0.85], [100, 0, 0, -100]);

  const footerOpacity = useTransform(scrollYProgress, [0.85, 0.9, 1], [0, 1, 1]);

  // Global solid black transition layer for "Updates" & "Footer"
  // Crosswire turns the background fully black for the lists at the end
  const blackBackgroundOpacity = useTransform(scrollYProgress, [0.7, 0.75], [0, 1]);

  return (
    <div className="fixed inset-0 pointer-events-none w-full h-[100vh] flex items-center justify-center">
      {/* ─── GLOBAL HEADER & NAVIGATION (Always visible or reacts slightly) ─── */}
      <header className="absolute top-0 w-full px-8 py-6 flex justify-between items-start pointer-events-auto z-50">
        <div className="flex items-center gap-3">
          {/* Replica of the interlocking geometric logo */}
          <div className="relative w-8 h-8 opacity-90">
            <div className="absolute inset-0 border-[1.5px] border-white rotate-45 transform origin-center scale-[0.6] translate-x-[4px]" />
            <div className="absolute inset-0 border-[1.5px] border-white rotate-45 transform origin-center scale-[0.6] -translate-x-[4px]" />
          </div>
          <span className="font-medium text-xl tracking-tight">FixYourUI</span>
        </div>
        
        <div className="hidden lg:block text-xs font-medium text-white/50 max-w-xs leading-relaxed text-center">
          We&apos;re building the next generation of
          interface optimization through
          AI-first diagnostic analysis.
        </div>

        <div>
          <button className="bg-white text-black px-5 py-2 rounded-lg font-semibold text-sm hover:bg-white/90 transition-colors pointer-events-auto shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            Sign up
          </button>
        </div>
      </header>

      {/* Right Side Navigation Dots */}
      <nav className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-6 z-50">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="w-1.5 h-1.5 rounded-full bg-white/30" />
        ))}
      </nav>

      {/* ─── SCENE 01: HERO ─── */}
      <motion.div 
        style={{ opacity: heroOpacity, y: heroY }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
      >
        <h1 className="font-display font-medium text-[clamp(2.5rem,8vw,11rem)] leading-[0.85] tracking-[0.02em] uppercase pointer-events-auto flex flex-col items-center">
          {/* THE NEXT */}
          <div className="flex items-center justify-center mb-2">
            <span className="mr-1">T</span>
            {/* Custom 'H' (missing left stem) */}
            <svg viewBox="0 0 100 120" className="h-[clamp(2rem,6vw,8.5rem)] w-auto fill-white mx-1">
              <path d="M40 50h40v-50h20v120h-20v-50h-40z" />
            </svg>
            {/* Custom 'E' (three parallel bars, no vertical stem) */}
            <svg viewBox="0 0 100 120" className="h-[clamp(2rem,6vw,8.5rem)] w-auto fill-white ml-1 mr-4">
              <rect x="0" y="0" width="85" height="20" />
              <rect x="0" y="50" width="75" height="20" />
              <rect x="0" y="100" width="85" height="20" />
            </svg>
            <span className="mr-1">N</span>
            {/* Custom 'E' */}
            <svg viewBox="0 0 100 120" className="h-[clamp(2rem,6vw,8.5rem)] w-auto fill-white mx-1">
              <rect x="0" y="0" width="85" height="20" />
              <rect x="0" y="50" width="75" height="20" />
              <rect x="0" y="100" width="85" height="20" />
            </svg>
            {/* Custom 'X' (split into 4 disconnected diagonals) */}
            <svg viewBox="0 0 100 120" className="h-[clamp(2rem,6vw,8.5rem)] w-[clamp(2rem,6vw,8.5rem)] fill-white mx-1 relative top-[-4px]">
              <polygon points="0,0 25,0 45,40 20,40" />
              <polygon points="100,0 75,0 55,40 80,40" />
              <polygon points="0,120 25,120 45,80 20,80" />
              <polygon points="100,120 75,120 55,80 80,80" />
            </svg>
            <span className="ml-[0.1em] tracking-[-0.1em]">T</span>
          </div>
          
          <div>GENERATION</div>
          
          <div className="flex items-center">
            UI OS<span className="text-white/40">.</span>
          </div>
        </h1>
      </motion.div>

      {/* ─── SCENE 02: ACCESS AT A GLANCE ─── */}
      <motion.div 
        style={{ opacity: accessOpacity, y: accessY }}
        className="absolute bottom-20 left-12 md:left-24 max-w-xl text-left"
      >
        <div className="inline-block px-3 py-1 border border-cyan-400/30 rounded-full text-[10px] font-bold tracking-[0.2em] text-cyan-400 mb-6 bg-cyan-400/10 backdrop-blur-md">
          01 PERFORMANCE
        </div>
        <h2 className="font-display text-[clamp(2.5rem,5vw,5rem)] font-medium leading-[0.9] tracking-[-0.04em] uppercase mb-6 drop-shadow-2xl">
          SEE THE<br />
          <span className="text-white/60">INVISIBLE.</span>
        </h2>
        <p className="text-lg text-white/70 max-w-md leading-relaxed font-medium">
          Identify Core Web Vital bottlenecks, broken CSS, and invisible layout shifts as they happen. 
          Stop guessing what is breaking conversions.
        </p>
      </motion.div>

      {/* ─── SCENE 03: AUTOMATED ONBOARDING ─── */}
      <motion.div 
        style={{ opacity: onboardOpacity, y: onboardY }}
        className="absolute bottom-20 left-12 md:left-24 max-w-2xl text-left"
      >
        <div className="inline-block px-3 py-1 border border-purple-400/30 rounded-full text-[10px] font-bold tracking-[0.2em] text-purple-400 mb-6 bg-purple-400/10 backdrop-blur-md">
          02 FIX GENERATION
        </div>
        <h2 className="font-display text-[clamp(2.5rem,5vw,5rem)] font-medium leading-[0.9] tracking-[-0.04em] uppercase mb-6 mix-blend-screen">
          AUTOMATED<br />
          <span className="text-white/60">REMEDIATION.</span>
        </h2>
        <p className="text-lg text-white/70 max-w-md leading-relaxed font-medium">
          Don't just find issues. Generate verified code patches and pull requests instantly. 
          Deploy fixes before users even notice the bug.
        </p>
      </motion.div>

      {/* ─── SCENE 04: COMPLIANT BY DEFAULT ─── */}
      <motion.div 
        style={{ opacity: compliantOpacity, y: compliantY }}
        className="absolute top-1/2 -translate-y-1/2 left-12 md:left-24 max-w-xl text-left"
      >
        <div className="inline-block px-3 py-1 border border-white/20 rounded-full text-[10px] font-bold tracking-[0.2em] text-white/80 mb-6 backdrop-blur-md">
          03 ACCESSIBILITY
        </div>
        <h2 className="font-display text-[clamp(2.5rem,5vw,5rem)] font-medium leading-[0.9] tracking-[-0.04em] uppercase mb-6 mix-blend-plus-lighter drop-shadow-[0_0_30px_rgba(255,255,255,0.4)]">
          COMPLIANT<br />
          <span className="text-white/60">BY DEFAULT.</span>
        </h2>
        <p className="text-lg text-white/70 max-w-md leading-relaxed font-medium">
          WCAG 2.2 AA validation built straight into your pipeline. 
          Protect your brand from accessibility lawsuits and open your UI to everyone.
        </p>
      </motion.div>

      {/* ─── SCENE 05: TRUSTED ─── */}
      <motion.div 
        style={{ opacity: trustedOpacity, y: trustedY }}
        className="absolute inset-0 flex items-center justify-center pointer-events-auto"
      >
        {/* Massive background text */}
        <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
          <span className="font-display text-[30vw] font-black leading-none tracking-tighter mix-blend-overlay">
            06
          </span>
        </div>
        
        <div className="relative z-10 w-full max-w-5xl px-8 flex justify-between gap-12">
          <div className="w-1/3">
            <h2 className="font-display text-4xl font-bold tracking-tight uppercase mb-8 text-white drop-shadow-md">
              TRUSTED<br />BY TEAMS
            </h2>
            <div className="flex gap-4">
              <button className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors backdrop-blur-md">←</button>
              <button className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors backdrop-blur-md">→</button>
            </div>
          </div>
          <div className="w-2/3 glass p-10 rounded-2xl border border-white/10 backdrop-blur-xl bg-white/[0.02]">
            <p className="text-2xl font-medium leading-normal mb-8 text-white/90">
              "FixYourUI cut our bug resolution time from two weeks to 48 hours. 
              The automated patching alone saved us an entire sprint of engineering overhead."
            </p>
            <div>
              <div className="font-bold text-lg">Alex Chen</div>
              <div className="text-white/50 text-sm">VP Engineering, ACME Corp</div>
            </div>
          </div>
        </div>
      </motion.div>


      {/* ─── BLACKOUT OVERLAYS FOR THE END SCENES ─── */}
      <motion.div 
        style={{ opacity: blackBackgroundOpacity }}
        className="absolute inset-0 bg-[#050505] z-0 pointer-events-none"
      />

      {/* ─── SCENE 06: UPDATES ─── */}
      <motion.div 
        style={{ opacity: updatesOpacity, y: updatesY }}
        className="absolute inset-0 pt-32 px-12 md:px-24 max-w-6xl mx-auto flex flex-col z-10 pointer-events-auto"
      >
        <h2 className="font-display text-2xl font-bold tracking-tight uppercase mb-12 text-white/50">
          07 UPDATES
        </h2>
        
        <div className="flex flex-col border-t border-white/10">
          {[
            { date: "Oct 12", title: "Core Web Vitals Engine 2.0" },
            { date: "Sep 28", title: "Automated Pull Requests for Next.js" },
            { date: "Sep 15", title: "New Custom AI Checkers" },
            { date: "Aug 30", title: "SOC2 Type II Compliance achieved" },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between py-8 border-b border-white/10 group cursor-pointer hover:bg-white/[0.02] transition-colors -mx-6 px-6">
              <div className="flex items-center gap-12">
                <span className="text-white/40 font-mono text-sm">{item.date}</span>
                <span className="text-2xl font-medium group-hover:text-cyan-400 transition-colors">{item.title}</span>
              </div>
              <button className="px-5 py-2 rounded-full border border-white/20 text-xs font-semibold uppercase tracking-widest group-hover:border-cyan-400 group-hover:text-cyan-400 transition-colors">
                Read Article
              </button>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <button className="text-white/60 hover:text-white underline underline-offset-4 text-sm font-semibold transition-colors">
            View all updates
          </button>
        </div>
      </motion.div>

      {/* ─── SCENE 07: FOOTER ─── */}
      <motion.div 
        style={{ opacity: footerOpacity }}
        className="absolute inset-0 pt-40 px-12 md:px-24 flex flex-col justify-between pb-12 z-10 pointer-events-auto"
      >
        <div className="text-center">
          <h2 className="font-display text-[clamp(4rem,10vw,12rem)] font-black tracking-[-0.05em] leading-[0.8] uppercase text-white mb-8">
            YOUR UI OS<span className="text-white/20">.</span>
          </h2>
          <div className="flex justify-center">
            <div className="flex p-1 bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm w-full max-w-md">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-transparent border-none outline-none px-4 py-3 text-white w-full placeholder:text-white/30"
              />
              <button className="bg-white text-black px-6 py-3 rounded-lg font-bold text-sm">
                Get Access
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-end border-t border-white/10 pt-8 mt-20">
          <div className="text-xl font-medium tracking-tight">FixYourUI</div>
          <div className="flex gap-8 text-sm font-medium text-white/50">
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">GitHub</a>
          </div>
          <div className="text-xs text-white/30 truncate">
            &copy; 2026 FixYourUI Inc. All rights reserved.
          </div>
        </div>
      </motion.div>
    </div>
  );
}
