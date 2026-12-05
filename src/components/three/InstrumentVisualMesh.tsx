import type { VisualInstrumentKind } from '../../data/catalog';

/**
 * Pure static/visual 3D surgical instrument mesh (Forceps, Scalpel, Scissors, Needle Holder, Probe)
 * used solely for illustrative UI previews. Contains zero physics or collision logic.
 */
export function InstrumentVisualMesh({
  type,
  jawOpen = 0.7,
  actionActive = false,
  accentColor = '#00E5FF',
  scale = 1,
}: {
  type: VisualInstrumentKind;
  jawOpen?: number;
  actionActive?: boolean;
  accentColor?: string;
  scale?: number;
}) {
  const halfAngle = 0.06 + jawOpen * 0.38;

  return (
    <group scale={scale}>
      {/* Brushed Titanium Shaft */}
      <mesh position={[0, 0.09, 0]}>
        <cylinderGeometry args={[0.008, 0.01, 0.18, 16]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.92} roughness={0.18} />
      </mesh>

      {/* Dark Carbon Proximal Sleeve */}
      <mesh position={[0, 0.21, 0]}>
        <cylinderGeometry args={[0.0115, 0.0115, 0.1, 16]} />
        <meshStandardMaterial color="#1e293b" metalness={0.55} roughness={0.38} />
      </mesh>

      {/* Status LED Collar Ring */}
      <mesh position={[0, 0.01, 0]}>
        <cylinderGeometry args={[0.012, 0.012, 0.016, 18]} />
        <meshStandardMaterial
          color={actionActive ? '#10B981' : accentColor}
          emissive={actionActive ? '#10B981' : accentColor}
          emissiveIntensity={actionActive ? 1.4 : 0.45}
          metalness={0.35}
          roughness={0.25}
        />
      </mesh>

      {/* Articulated Clevis Hinge */}
      <mesh position={[0, -0.006, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.009, 0.009, 0.018, 14]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Tool-Specific Distal End Effector */}
      {type === 'scalpel' ? (
        <group position={[0, -0.03, 0]}>
          <mesh rotation={[0, 0, Math.PI]}>
            <coneGeometry args={[0.012, 0.048, 4]} />
            <meshStandardMaterial
              color="#f8fafc"
              emissive={actionActive ? '#10B981' : '#000000'}
              emissiveIntensity={actionActive ? 0.55 : 0}
              metalness={0.98}
              roughness={0.08}
            />
          </mesh>
        </group>
      ) : type === 'probe' ? (
        <group position={[0, -0.032, 0]}>
          <mesh>
            <cylinderGeometry args={[0.0025, 0.006, 0.055, 12]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.95} roughness={0.12} />
          </mesh>
          <mesh position={[0, -0.028, 0]}>
            <sphereGeometry args={[0.0065, 14, 14]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive={actionActive ? '#10B981' : '#00E5FF'}
              emissiveIntensity={1.6}
            />
          </mesh>
        </group>
      ) : type === 'needle_holder' ? (
        <group position={[0, -0.012, 0]}>
          <mesh position={[-0.005, -0.018, 0]} rotation={[0, 0, -halfAngle * 0.6]}>
            <boxGeometry args={[0.006, 0.036, 0.008]} />
            <meshStandardMaterial color="#64748b" metalness={0.88} roughness={0.22} />
          </mesh>
          <mesh position={[0.005, -0.018, 0]} rotation={[0, 0, halfAngle * 0.6]}>
            <boxGeometry args={[0.006, 0.036, 0.008]} />
            <meshStandardMaterial color="#64748b" metalness={0.88} roughness={0.22} />
          </mesh>
          <mesh position={[0.006, -0.032, 0.005]} rotation={[Math.PI * 0.15, 0.3, Math.PI * 0.6]}>
            <torusGeometry args={[0.022, 0.0018, 10, 24, Math.PI * 1.1]} />
            <meshStandardMaterial color="#f8fafc" metalness={0.98} roughness={0.08} />
          </mesh>
        </group>
      ) : (
        <group position={[0, -0.012, 0]}>
          <mesh position={[-0.004, -0.022, 0]} rotation={[0, 0, -halfAngle]}>
            <boxGeometry args={[type === 'scissors' ? 0.0035 : 0.0055, 0.044, 0.007]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.95} roughness={0.14} />
          </mesh>
          <mesh position={[0.004, -0.022, 0]} rotation={[0, 0, halfAngle]}>
            <boxGeometry args={[type === 'scissors' ? 0.0035 : 0.0055, 0.044, 0.007]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.95} roughness={0.14} />
          </mesh>
        </group>
      )}
    </group>
  );
}
