import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { createEquipmentTextures } from '../Materials/equipmentTextures';

interface ProDumbbellModelProps {
  scale?: number;
  showPlateAccents?: boolean;
}

/**
 * Precision-modeled Olympic Pro Dumbbell:
 * - Ergonomic lathe-contoured brushed stainless handle
 * - Dual diamond-knurled gripping bands
 * - Machined stainless flanged collars
 * - Multi-bevel matte black rubber heads with subtle #D93838 crimson calibration rings
 * - Recessed stainless hex bolts
 */
export function ProDumbbellModel({ scale = 1, showPlateAccents = true }: ProDumbbellModelProps) {
  const textures = useMemo(() => createEquipmentTextures(), []);

  // Contoured ergonomic steel handle profile (revolved along Y, then rotated horizontal)
  const handleGeo = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    const halfLen = 1.05;
    const steps = 28;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const y = -halfLen + t * (halfLen * 2);
      // Center ergonomic swell + slight collar taper
      const norm = (t - 0.5) * 2;
      const r = 0.145 + 0.036 * Math.cos(norm * Math.PI * 0.55);
      pts.push(new THREE.Vector2(r, y));
    }
    const geo = new THREE.LatheGeometry(pts, 40);
    geo.rotateZ(Math.PI / 2);
    return geo;
  }, []);

  // Beveled rubber plate head geometry (lathe with dual-step pro chamfers)
  const headGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, -0.34),
      new THREE.Vector2(0.58, -0.34),
      new THREE.Vector2(0.72, -0.22),
      new THREE.Vector2(0.73, -0.04),
      new THREE.Vector2(0.7, -0.014),
      new THREE.Vector2(0.7, 0.014),
      new THREE.Vector2(0.73, 0.04),
      new THREE.Vector2(0.72, 0.22),
      new THREE.Vector2(0.58, 0.34),
      new THREE.Vector2(0.0, 0.34),
    ];
    const geo = new THREE.LatheGeometry(pts, 48);
    geo.rotateZ(Math.PI / 2);
    return geo;
  }, []);

  const collarGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.14, -0.11),
      new THREE.Vector2(0.25, -0.11),
      new THREE.Vector2(0.28, -0.05),
      new THREE.Vector2(0.28, 0.05),
      new THREE.Vector2(0.25, 0.11),
      new THREE.Vector2(0.14, 0.11),
    ];
    const geo = new THREE.LatheGeometry(pts, 36);
    geo.rotateZ(Math.PI / 2);
    return geo;
  }, []);

  const materials = useMemo(() => {
    const brushedSteel = new THREE.MeshStandardMaterial({
      color: '#cfd4da',
      metalness: 0.94,
      roughness: 0.24,
      roughnessMap: textures.brushedMap,
      bumpMap: textures.brushedMap,
      bumpScale: 0.004,
      envMapIntensity: 1.5,
    });

    const knurledSteel = new THREE.MeshStandardMaterial({
      color: '#b8bec6',
      metalness: 0.9,
      roughness: 0.48,
      bumpMap: textures.knurlMap,
      bumpScale: 0.032,
      roughnessMap: textures.knurlMap,
      envMapIntensity: 1.45,
    });

    const matteRubber = new THREE.MeshStandardMaterial({
      color: '#141416',
      metalness: 0.12,
      roughness: 0.76,
      bumpMap: textures.rubberMap,
      bumpScale: 0.014,
      envMapIntensity: 0.75,
    });

    const crimsonAccent = new THREE.MeshStandardMaterial({
      color: '#D93838',
      metalness: 0.55,
      roughness: 0.34,
      emissive: new THREE.Color('#4d0b0b'),
      emissiveIntensity: 0.25,
    });

    const darkBolt = new THREE.MeshStandardMaterial({
      color: '#2b2e33',
      metalness: 0.85,
      roughness: 0.36,
    });

    return { brushedSteel, knurledSteel, matteRubber, crimsonAccent, darkBolt };
  }, [textures]);

  useEffect(() => {
    return () => {
      textures.dispose();
      handleGeo.dispose();
      headGeo.dispose();
      collarGeo.dispose();
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [textures, handleGeo, headGeo, collarGeo, materials]);

  const headOffsets = [-1.42, 1.42];
  const knurlOffsets = [-0.52, 0.52];
  const collarOffsets = [-0.98, 0.98];

  return (
    <group scale={scale}>
      {/* Contoured Handle Core */}
      <mesh geometry={handleGeo} material={materials.brushedSteel} castShadow receiveShadow />

      {/* Center Smooth Ring + Knurled Gripping Zones */}
      {knurlOffsets.map((x) => (
        <mesh
          key={`knurl-${x}`}
          position={[x, 0, 0]}
          rotation={[0, 0, Math.PI / 2]}
          material={materials.knurledSteel}
          castShadow
        >
          <cylinderGeometry args={[0.179, 0.168, 0.72, 40, 1, false]} />
        </mesh>
      ))}

      {/* Precision Machined Stainless Collars */}
      {collarOffsets.map((x) => (
        <mesh
          key={`collar-${x}`}
          position={[x, 0, 0]}
          geometry={collarGeo}
          material={materials.brushedSteel}
          castShadow
        />
      ))}

      {/* Rubber-Coated Beveled Heads & Crimson Calibration Rings */}
      {headOffsets.map((x, index) => {
        const dir = index === 0 ? -1 : 1;
        return (
          <group key={`head-${x}`} position={[x, 0, 0]}>
            <mesh geometry={headGeo} material={materials.matteRubber} castShadow receiveShadow />

            {/* Subtle Hairline Center Groove Accent */}
            {showPlateAccents && (
              <mesh rotation={[0, 0, Math.PI / 2]} material={materials.crimsonAccent}>
                <cylinderGeometry args={[0.706, 0.706, 0.014, 48]} />
              </mesh>
            )}

            {/* Machined Anodized Hub Cap + Recessed Steel Socket Bolt */}
            <mesh
              position={[dir * 0.342, 0, 0]}
              rotation={[0, 0, Math.PI / 2]}
              material={materials.darkBolt}
            >
              <cylinderGeometry args={[0.24, 0.25, 0.016, 32]} />
            </mesh>
            {showPlateAccents && (
              <mesh
                position={[dir * 0.346, 0, 0]}
                rotation={[0, Math.PI / 2, 0]}
                material={materials.crimsonAccent}
              >
                <torusGeometry args={[0.38, 0.0085, 16, 48]} />
              </mesh>
            )}
            <mesh
              position={[dir * 0.352, 0, 0]}
              rotation={[0, 0, Math.PI / 2]}
              material={materials.brushedSteel}
            >
              <cylinderGeometry args={[0.072, 0.072, 0.018, 6]} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
