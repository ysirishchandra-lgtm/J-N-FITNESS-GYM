import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

interface StudioLightingProps {
  sweepProgressRef?: React.MutableRefObject<number>;
  sweepAuto?: boolean;
}

/**
 * Self-contained 3-point + sweeping strip studio rig.
 * Zero external HDRI network calls — uses baked local Lightformers.
 */
export function StudioLighting({ sweepProgressRef, sweepAuto = false }: StudioLightingProps) {
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const rimLightRef = useRef<THREE.SpotLight>(null);

  useFrame(({ clock }) => {
    if (!keyLightRef.current) return;
    if (sweepAuto) {
      const t = clock.getElapsedTime();
      keyLightRef.current.position.x = Math.sin(t * 2.1) * 4.2;
      keyLightRef.current.position.y = 3.6 + Math.cos(t * 1.4) * 0.8;
    } else if (sweepProgressRef) {
      const p = sweepProgressRef.current;
      keyLightRef.current.position.x = THREE.MathUtils.lerp(-4.5, 4.8, p);
      keyLightRef.current.position.y = THREE.MathUtils.lerp(4.2, 2.4, Math.sin(p * Math.PI));
    }
  });

  return (
    <>
      <ambientLight intensity={0.22} color="#e8eaed" />

      {/* Cool White Sweeping Studio Strip Key Light */}
      <directionalLight
        ref={keyLightRef}
        position={[-2.5, 3.8, 3.4]}
        intensity={2.8}
        color="#F8FAFC"
        castShadow
        shadow-mapSize={[512, 512]}
      />

      {/* Secondary Soft White Fill for Knurling Contrast */}
      <directionalLight position={[2.2, -1.8, 2.6]} intensity={0.9} color="#D4D8DF" />

      {/* Signature #D93838 Crimson Rim Light */}
      <spotLight
        ref={rimLightRef}
        position={[-3.4, 2.2, -2.8]}
        intensity={32}
        distance={14}
        angle={0.72}
        penumbra={0.85}
        color="#D93838"
      />
      <pointLight position={[3.2, -1.6, -2.2]} intensity={14} distance={10} color="#A91E24" />

      {/* Procedural Self-Contained Specular Reflection Softboxes */}
      <Environment resolution={128} frames={1}>
        <group rotation={[-Math.PI / 4, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={3.2}
            color="#FFFFFF"
            position={[0, 4, 2]}
            scale={[8, 1.4, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={2.1}
            color="#D93838"
            position={[-4, 1, -3]}
            scale={[4, 4, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.2}
            color="#E5E7EB"
            position={[4, -2, 2]}
            scale={[5, 1.2, 1]}
            target={[0, 0, 0]}
          />
        </group>
      </Environment>
    </>
  );
}
