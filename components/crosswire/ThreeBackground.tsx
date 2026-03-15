"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { MotionValue } from "framer-motion";

const GRID_SIZE = 15;
const COUNT = GRID_SIZE * GRID_SIZE;
const SPACING = 2.2;

function SceneContent({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const mouse = useRef({ x: 0, y: 0 });

  // Pre-calculate random initial data for each instance
  const instanceData = useMemo(() => {
    const data = [];
    let idx = 0;
    for (let x = 0; x < GRID_SIZE; x++) {
      for (let z = 0; z < GRID_SIZE; z++) {
        data.push({
          id: idx++,
          gridX: x - GRID_SIZE / 2,
          gridZ: z - GRID_SIZE / 2,
          randHeight: Math.random() * 4 + 1,
          randRot: new THREE.Euler(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI),
          randSpeed: Math.random() * 2 + 0.5,
        });
      }
    }
    return data;
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;

    const scroll = scrollYProgress.get(); // 0 to 1
    const t = state.clock.getElapsedTime();

    // Smooth mouse parallax
    mouse.current.x += (state.pointer.x - mouse.current.x) * 0.05;
    mouse.current.y += (state.pointer.y - mouse.current.y) * 0.05;

    // SCROLL LOGIC MAPPING:
    // ...
    instanceData.forEach((data, i) => {
      // Base coordinate in the grid
      const baseX = data.gridX * SPACING;
      const baseZ = data.gridZ * SPACING;
      
      let targetX = baseX;
      let targetY = 0;
      let targetZ = baseZ;
      let scale = 1;
      let rotX = 0;
      let rotY = 0;
      let rotZ = 0;

      if (scroll < 0.15) {
        const progress = scroll / 0.15;
        targetX = baseX * (1.5 - progress * 0.5);
        targetY = Math.sin(t * data.randSpeed + data.id) * 3 + data.randHeight;
        targetZ = baseZ * (1.5 - progress * 0.5) - 4;
        rotX = data.randRot.x + t * 0.2;
        rotY = data.randRot.y + t * 0.2;
        rotZ = data.randRot.z + t * 0.2;
      } else if (scroll < 0.3) {
        targetY = -4; 
        scale = 0.9;
      } else if (scroll < 0.45) {
        targetY = -4 + Math.sin(data.gridX * 0.5 + t * 2) * 2 + Math.cos(data.gridZ * 0.5 + t) * 1.5;
        scale = 0.9;
      } else if (scroll < 0.6) {
        const distanceToCenter = Math.abs(data.gridX) + Math.abs(data.gridZ);
        targetY = -10 + (20 - distanceToCenter * 1.5);
        scale = 0.95;
      } else if (scroll < 0.75) {
        targetY = -3;
        scale = 0.9;
        rotY = t * 0.1;
      } else {
        const sinkProgress = Math.min((scroll - 0.75) / 0.25, 1);
        targetY = -3 - (sinkProgress * 20);
        scale = Math.max(0.9 - sinkProgress, 0);
      }

      dummy.position.lerp(new THREE.Vector3(targetX, targetY, targetZ), 0.05);
      
      const currentQuat = new THREE.Quaternion().copy(dummy.quaternion);
      const targetQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(rotX, rotY, rotZ));
      currentQuat.slerp(targetQuat, 0.05);
      dummy.quaternion.copy(currentQuat);
      
      const currentScale = dummy.scale.x;
      const newScale = THREE.MathUtils.lerp(currentScale, scale, 0.05);
      dummy.scale.set(newScale, newScale, newScale);

      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    
    meshRef.current.instanceMatrix.needsUpdate = true;

    const globalRotX = scroll * Math.PI * 0.5 + mouse.current.y * 0.1;
    const globalRotY = scroll * Math.PI * 0.2 + mouse.current.x * 0.1;
    meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, globalRotX, 0.05);
    meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, globalRotY, 0.05);
  });

  return (
    <group position={[0, 0, -10]}>
      <instancedMesh ref={meshRef} args={[undefined, undefined, COUNT]}>
        <boxGeometry args={[2, 2, 2]} />
        {/* R3F Materials don't accept standard transition strings easily in instances, we stick to a unified material that reacts well to env lighting */}
        <meshPhysicalMaterial
          color="#ffffff"
          roughness={0.1}
          metalness={0.8}
          transmission={0.2}
          thickness={1.5}
          ior={1.5}
        />
      </instancedMesh>
    </group>
  );
}

export default function ThreeBackground({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  return (
    <div className="w-full h-screen bg-[#050505]">
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }} dpr={[1, 1.5]}>
        <color attach="background" args={["#050505"]} />
        <ambientLight intensity={0.4} />
        
        {/* Cinematic Lighting inspired by Crosswire */}
        <directionalLight position={[10, 10, 10]} intensity={2} color="#f49438" /> {/* Warm Orange */}
        <directionalLight position={[-10, 5, -10]} intensity={3} color="#00d4ff" /> {/* Cyan Edge */}
        <pointLight position={[0, -5, 5]} intensity={5} color="#aa55ff" distance={20} /> {/* Purple Core */}
        
        <SceneContent scrollYProgress={scrollYProgress} />
        
        {/* Sparkles for depth */}
        <Sparkles count={200} scale={30} size={2} speed={0.4} opacity={0.2} color="#00d4ff" />

        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
