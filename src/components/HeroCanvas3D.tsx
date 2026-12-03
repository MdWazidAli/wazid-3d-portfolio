"use client";

import React, { Component, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_55%_45%,rgba(158,81,92,0.16),transparent_55%),radial-gradient(circle_at_25%_75%,rgba(234,229,220,0.08),transparent_55%)]" />
      );
    }
    return this.props.children;
  }
}

function EditorialParticleConstellation() {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const { particlePositions, linePositions } = useMemo(() => {
    const count = 110;
    const radius = 3.6;
    const pts: THREE.Vector3[] = [];
    const positions = new Float32Array(count * 3);

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;

      const jitter = 0.88 + ((i * 19) % 13) * 0.02;
      const vx = x * radius * jitter;
      const vy = y * radius * jitter * 0.72;
      const vz = z * radius * jitter - 1.2;

      pts.push(new THREE.Vector3(vx, vy, vz));
      positions[i * 3] = vx;
      positions[i * 3 + 1] = vy;
      positions[i * 3 + 2] = vz;
    }

    const segments: number[] = [];
    const maxDist = 1.45;
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < maxDist) {
          segments.push(
            pts[i].x,
            pts[i].y,
            pts[i].z,
            pts[j].x,
            pts[j].y,
            pts[j].z
          );
        }
      }
    }

    return {
      particlePositions: positions,
      linePositions: new Float32Array(segments),
    };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const targetX = state.pointer.y * 0.28;
    const targetY = state.pointer.x * 0.35;

    if (groupRef.current) {
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX + Math.sin(t * 0.2) * 0.05,
        0.04
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY + t * 0.055,
        0.04
      );
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.12;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={ringRef} rotation={[Math.PI / 2.8, 0.3, 0]} position={[0, -0.2, -1.6]}>
        <torusGeometry args={[2.9, 0.008, 12, 120]} />
        <meshBasicMaterial color="#D6C3B3" transparent opacity={0.18} />
      </mesh>

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#EAE5DC"
          size={0.045}
          sizeAttenuation
          transparent
          opacity={0.42}
        />
      </points>

      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#9E515C" transparent opacity={0.14} />
      </lineSegments>
    </group>
  );
}

export default function HeroCanvas3D() {
  return (
    <WebGLErrorBoundary>
      <div className="pointer-events-none absolute inset-0 h-full w-full">
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0, 7.2], fov: 46 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={0.5} />
          <pointLight position={[4, 4, 4]} intensity={1.2} color="#EAE5DC" />
          <pointLight position={[-4, -3, 2]} intensity={1.1} color="#9E515C" />
          <EditorialParticleConstellation />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
