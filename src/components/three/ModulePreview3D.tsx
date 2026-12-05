import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type * as THREE from 'three';
import type { ModulePreviewSpec } from '../../data/catalog';
import { AnatomicalHeart3D } from './AnatomicalHeart3D';
import { LocalStudioEnvironment } from './LocalStudioEnvironment';

/**
 * Purely visual, static 3D diorama previews for the Round 1 Procedure Briefing & Mockup pages.
 * Uses zero physics engines, zero collision solvers, and zero computer vision inputs.
 */
function PreviewMesh({ kind }: { kind: ModulePreviewSpec['previewAnatomy'] }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.42;
    }
  });

  if (kind === 'heart') {
    return (
      <group ref={ref} position={[0, -0.04, 0]}>
        <AnatomicalHeart3D visualStyle="clinical" bpm={72} showStenosis scale={2.85} />
      </group>
    );
  }

  if (kind === 'pegboard') {
    const pegs: Array<[number, number, string]> = [
      [-0.45, -0.2, '#38bdf8'],
      [-0.45, 0.2, '#92db67'],
      [-0.15, 0, '#f59e0b'],
      [0.15, 0, '#64748b'],
      [0.45, -0.2, '#64748b'],
      [0.45, 0.2, '#64748b'],
    ];
    return (
      <group ref={ref} rotation={[0.35, 0, 0]}>
        <mesh position={[0, -0.1, 0]}>
          <boxGeometry args={[1.55, 0.1, 0.95]} />
          <meshStandardMaterial color="#0f172a" metalness={0.62} roughness={0.32} />
        </mesh>
        {pegs.map(([x, z, color], idx) => (
          <group key={idx} position={[x, 0.04, z]}>
            <mesh>
              <cylinderGeometry args={[0.025, 0.032, 0.22, 16]} />
              <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.25} />
            </mesh>
            {idx < 3 && (
              <mesh position={[0, -0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.085, 0.024, 14, 28]} />
                <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} roughness={0.25} />
              </mesh>
            )}
          </group>
        ))}
      </group>
    );
  }

  if (kind === 'tissue-pad') {
    return (
      <group ref={ref} rotation={[0.4, 0, 0]}>
        <mesh>
          <boxGeometry args={[1.55, 0.16, 1.1]} />
          <meshStandardMaterial color="#9f4a45" roughness={0.28} metalness={0.05} />
        </mesh>
        {[-0.45, -0.15, 0.15, 0.45].map((x, i) => (
          <mesh key={i} position={[x, 0.09, Math.sin(i) * 0.16]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.055, 0.085, 24]} />
            <meshBasicMaterial color="#10B981" />
          </mesh>
        ))}
      </group>
    );
  }

  if (kind === 'brain') {
    return (
      <group ref={ref}>
        <mesh position={[-0.22, 0, 0]} scale={[0.92, 0.85, 1.25]}>
          <dodecahedronGeometry args={[0.52, 2]} />
          <meshStandardMaterial color="#c084fc" emissive="#6d28d9" emissiveIntensity={0.25} roughness={0.35} />
        </mesh>
        <mesh position={[0.22, 0, 0]} scale={[0.92, 0.85, 1.25]}>
          <dodecahedronGeometry args={[0.52, 2]} />
          <meshStandardMaterial color="#a78bfa" emissive="#5b21b6" emissiveIntensity={0.25} roughness={0.35} />
        </mesh>
      </group>
    );
  }

  return (
    <group ref={ref} rotation={[0.38, 0, 0]}>
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[1.65, 0.08, 1.1]} />
        <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.3} />
      </mesh>
      {[-0.3, -0.1, 0.1, 0.3].map((z, idx) => (
        <mesh key={idx} position={[0, 0, z]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.022, 0.022, 1.05, 14]} />
          <meshStandardMaterial
            color={['#00E5FF', '#10B981', '#38BDF8', '#A78BFA'][idx]}
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}

export function ModulePreview3D({
  kind,
  heightClass = 'h-64',
}: {
  kind: ModulePreviewSpec['previewAnatomy'];
  heightClass?: string;
}) {
  return (
    <div className={`${heightClass} w-full overflow-hidden rounded-2xl border border-slate-800 bg-[#040812]`}>
      <Canvas camera={{ position: [0, 0.65, 2.55], fov: 40 }} dpr={[1, 1.75]}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 6, 4]} intensity={2.0} />
        <pointLight position={[-3, 2, 3]} intensity={1.1} color="#00E5FF" />
        <LocalStudioEnvironment intensity={0.65} />
        <PreviewMesh kind={kind} />
        <OrbitControls enableZoom={false} enablePan={false} enableDamping dampingFactor={0.07} />
      </Canvas>
    </div>
  );
}
