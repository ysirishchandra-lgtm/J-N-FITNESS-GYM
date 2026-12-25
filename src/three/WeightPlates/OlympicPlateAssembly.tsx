import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { createEquipmentTextures } from '../Materials/equipmentTextures';

interface OlympicPlateAssemblyProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
}

/**
 * Secondary calibrated Olympic bumper plate positioned behind the hero dumbbell
 * for architectural depth and light interplay.
 */
export function OlympicPlateAssembly({
  position = [2.1, -0.35, -1.8],
  rotation = [0.18, -0.58, 0.08],
}: OlympicPlateAssemblyProps) {
  const textures = useMemo(() => createEquipmentTextures(), []);

  const plateGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.32, -0.14),
      new THREE.Vector2(1.1, -0.14),
      new THREE.Vector2(1.22, -0.09),
      new THREE.Vector2(1.22, 0.09),
      new THREE.Vector2(1.1, 0.14),
      new THREE.Vector2(0.32, 0.14),
    ];
    const geo = new THREE.LatheGeometry(pts, 56);
    geo.rotateX(Math.PI / 2);
    return geo;
  }, []);

  const materials = useMemo(() => {
    const rubber = new THREE.MeshStandardMaterial({
      color: '#131315',
      metalness: 0.14,
      roughness: 0.76,
      bumpMap: textures.rubberMap,
      bumpScale: 0.012,
    });
    const steelHub = new THREE.MeshStandardMaterial({
      color: '#b8bfc7',
      metalness: 0.94,
      roughness: 0.25,
      bumpMap: textures.brushedMap,
      bumpScale: 0.004,
    });
    const redRing = new THREE.MeshStandardMaterial({
      color: '#D93838',
      metalness: 0.45,
      roughness: 0.35,
      emissive: new THREE.Color('#6b1111'),
      emissiveIntensity: 0.35,
    });
    return { rubber, steelHub, redRing };
  }, [textures]);

  useEffect(() => {
    return () => {
      textures.dispose();
      plateGeo.dispose();
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [textures, plateGeo, materials]);

  return (
    <group position={position} rotation={rotation}>
      <mesh geometry={plateGeo} material={materials.rubber} receiveShadow />
      <mesh position={[0, 0, 0.142]} material={materials.redRing}>
        <torusGeometry args={[0.88, 0.016, 16, 56]} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.steelHub}>
        <cylinderGeometry args={[0.32, 0.32, 0.29, 36]} />
      </mesh>
    </group>
  );
}
