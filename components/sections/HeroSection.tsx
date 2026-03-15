"use client";

import { useRef, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles, Instances, Instance, Environment } from "@react-three/drei";
import { motion, useScroll, useTransform } from "framer-motion";
import * as THREE from "three";
import Link from "next/link";
import AuditModal from "@/components/ui/AuditModal";

import dynamic from "next/dynamic";

// ─── 3D BACKGROUND SCENE ───

function FloatingShapes() {
  const groupRef = useRef<THREE.Group>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    // Smooth mouse parallax
    mouse.current.x += (state.pointer.x - mouse.current.x) * 0.05;
    mouse.current.y += (state.pointer.y - mouse.current.y) * 0.05;

    if (groupRef.current) {
      groupRef.current.rotation.y = mouse.current.x * 0.3;
      groupRef.current.rotation.x = -mouse.current.y * 0.2;
    }
  });

  // Randomize instance positions once
  const instances = useMemo(() => {
    return Array.from({ length: 15 }).map(() => ({
      position: [
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 10 - 5,
      ] as [number, number, number],
      rotation: [
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        0,
      ] as [number, number, number],
      scale: 0.5 + Math.random(),
    }));
  }, []);

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
        <Instances limit={15}>
          <octahedronGeometry args={[1, 0]} />
          <meshPhysicalMaterial
            color="#aa55ff"
            emissive="#7928ca"
            emissiveIntensity={0.6}
            roughness={0.1}
            metalness={0.8}
            transmission={0.9}
            thickness={1.5}
            ior={1.5}
            wireframe={true}
          />
          {instances.map((props, i) => (
            <Instance key={i} {...props} />
          ))}
        </Instances>
      </Float>

      {/* Main centerpiece */}
      <Float speed={1.5} rotationIntensity={2} floatIntensity={3}>
        <mesh position={[4, 1, -2]} scale={2.5}>
          <icosahedronGeometry args={[1, 1]} />
          <meshPhysicalMaterial
            color="#f49438"
            emissive="#ff2d7a"
            emissiveIntensity={0.4}
            roughness={0.2}
            metalness={0.9}
            wireframe={true}
          />
        </mesh>
      </Float>
    </group>
  );
}

function SceneComponent() {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.5]}
      className="!pointer-events-none"
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} color="#aa55ff" />
      <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#f49438" />
      
      <FloatingShapes />
      
      <Sparkles count={150} scale={25} size={3} speed={0.4} opacity={0.4} color="#aa55ff" />
      <Sparkles count={50} scale={25} size={5} speed={0.2} opacity={0.6} color="#f49438" />
      
      <Environment preset="city" />
    </Canvas>
  );
}

// Since R3F doesn't support SSR well, we dynamically import it on the client
const Scene = dynamic(() => Promise.resolve(SceneComponent), { ssr: false });

// ─── HERO COMPONENT ───

const trustLogos = [
  { name: "Global Reach", icon: "🌐" },
  { name: "Secure", icon: "🔒" },
  { name: "Lightning Fast", icon: "⚡" },
  { name: "Analytics", icon: "📊" },
  { name: "Scaleable", icon: "📈" },
];

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const canvasY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen min-h-[800px] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* 3D WebGL Background Layer */}
      <motion.div 
        style={{ y: canvasY, opacity }}
        className="absolute inset-0 z-0"
      >
        <Scene />
        {/* Dark radial fade at bottom to blend into next section */}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background to-transparent pointer-events-none" />
      </motion.div>

      {/* Content Layer */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 w-full max-w-7xl mx-auto px-6 flex flex-col items-center mt-20"
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="flex justify-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass border border-accent-purple/30 text-xs font-bold tracking-widest uppercase text-text-primary shadow-glow-purple">
            <span className="w-2 h-2 rounded-full bg-accent-orange animate-pulse" />
            Next Gen Website Intelligence
          </div>
        </motion.div>

        {/* Huge Cinematic Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-center text-[clamp(4rem,10vw,8rem)] font-black tracking-[-0.04em] leading-[0.85] text-text-primary mb-8"
        >
          YOUR WEBSITE IS
          <br />
          <span className="gradient-text-orange">LEAKING GROWTH.</span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-center text-text-muted text-[clamp(1rem,2vw,1.25rem)] max-w-2xl mx-auto mb-12 leading-relaxed font-medium"
        >
          FixYourUI crawls, renders, and analyzes your site across UX, SEO,
          performance, and conversions — then delivers prioritized fixes.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full sm:w-auto"
        >
          <button
            onClick={() => setAuditModalOpen(true)}
            className="px-10 py-5 rounded-full font-bold text-sm tracking-widest uppercase bg-accent-orange text-background hover:bg-white transition-colors duration-300 w-full sm:w-auto text-center"
          >
            Run Free Audit →
          </button>
          <Link
            href="/demo"
            className="px-10 py-5 rounded-full font-bold text-sm tracking-widest uppercase glass text-text-primary hover:bg-white/10 transition-colors duration-300 w-full sm:w-auto text-center"
          >
            See Live Demo
          </Link>
        </motion.div>
      </motion.div>

      {/* Trust Strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="absolute bottom-12 w-full flex flex-col items-center gap-4 z-10"
      >
        <div className="flex items-center justify-center gap-8 flex-wrap max-w-4xl mx-auto px-6">
          {trustLogos.map((logo) => (
            <div
              key={logo.name}
              className="flex items-center gap-2 text-text-muted text-xs font-bold tracking-widest uppercase hover:text-white transition-colors cursor-default"
            >
              <span className="text-base">{logo.icon}</span>
              {logo.name}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Audit Modal */}
      <AuditModal 
        isOpen={auditModalOpen} 
        onClose={() => setAuditModalOpen(false)} 
      />
    </section>
  );
}
