"use client";

import { useScroll } from "framer-motion";
import ThreeBackground from "./ThreeBackground";
import HTMLOverlays from "./HTMLOverlays";
import { useEffect } from "react";

export default function CrosswireApp() {
  const { scrollYProgress } = useScroll();

  // Custom Cursor logic
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const cursor = document.getElementById("crosswire-cursor");
      if (cursor) {
        cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="relative w-full bg-[#050505] text-white">
      {/* Custom Crosswire 3D Pyramid Cursor (Simulated with CSS) */}
      <div 
        id="crosswire-cursor"
        className="fixed top-0 left-0 w-6 h-6 pointer-events-none z-[9999] mix-blend-screen transition-transform duration-75 ease-out -ml-3 -mt-3 hidden md:block"
        style={{
          background: "radial-gradient(circle, rgba(0,212,255,0.8) 0%, rgba(0,212,255,0) 70%)",
          filter: "blur(2px)",
        }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-b-[10px] border-l-transparent border-r-transparent border-b-cyan-400 drop-shadow-[0_0_8px_rgba(0,212,255,1)]" />
      </div>

      {/* Fixed 3D WebGL Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <ThreeBackground scrollYProgress={scrollYProgress} />
      </div>

      {/* The Scroll Rig (Creates the height for scrolling) */}
      {/* 7 scenes * 100vh = 700vh total scrollable area */}
      <div className="relative z-10 w-full h-[700vh]">
        <HTMLOverlays scrollYProgress={scrollYProgress} />
      </div>

      {/* Vignette Overlay to match Crosswire's dark atmospheric edges */}
      <div className="fixed inset-0 z-20 pointer-events-none shadow-[inset_0_0_150px_rgba(5,5,5,0.9)]" />
    </div>
  );
}
