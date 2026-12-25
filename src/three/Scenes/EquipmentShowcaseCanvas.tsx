import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { ProDumbbellModel } from '../Dumbbell/ProDumbbellModel';
import { OlympicPlateAssembly } from '../WeightPlates/OlympicPlateAssembly';
import { StudioLighting } from '../Lighting/StudioLighting';

interface EquipmentRigProps {
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}

function EquipmentChoreographyRig({
  scrollProgressRef,
  pointerRef,
  reducedMotion,
}: EquipmentRigProps) {
  const dumbbellRef = useRef<THREE.Group>(null);
  const platesRef = useRef<THREE.Group>(null);
  const { camera } = useThree();

  const smoothProgress = useRef(0);
  const smoothPointer = useRef({ x: 0, y: 0 });
  const targetCamPos = useRef(new THREE.Vector3());
  const targetLookAt = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const lerpSpeed = reducedMotion ? 1 : dt * 6;

    smoothProgress.current = THREE.MathUtils.lerp(
      smoothProgress.current,
      scrollProgressRef.current,
      lerpSpeed
    );
    smoothPointer.current.x = THREE.MathUtils.lerp(
      smoothPointer.current.x,
      pointerRef.current.x,
      dt * 4.5
    );
    smoothPointer.current.y = THREE.MathUtils.lerp(
      smoothPointer.current.y,
      pointerRef.current.y,
      dt * 4.5
    );

    const p = smoothProgress.current;
    const px = smoothPointer.current.x;
    const py = smoothPointer.current.y;

    // 4-Stage Apple/Lusion Scroll Choreography:
    // 0.00 -> 0.25: Establishing silhouette
    // 0.25 -> 0.52: Glide tightly toward knurled stainless steel grip (PRECISION)
    // 0.52 -> 0.78: Rotate onto beveled matte-black & crimson weight plate (POWER)
    // 0.78 -> 1.00: Pull camera outward to reveal full dumbbell + Olympic plate (PERFORMANCE)
    let camX = 0;
    let camY = 0.22;
    let camZ = 4.6;
    let lookX = 0;
    let rotY = -0.35;
    let rotX = 0.16;
    let rotZ = -0.06;

    if (p < 0.3) {
      const k = p / 0.3;
      camX = THREE.MathUtils.lerp(0.28, 0.0, k);
      camY = THREE.MathUtils.lerp(0.42, 0.14, k);
      camZ = THREE.MathUtils.lerp(5.55, 3.05, k);
      rotY = THREE.MathUtils.lerp(-0.46, 0.12, k);
      rotX = THREE.MathUtils.lerp(0.22, 0.09, k);
      rotZ = THREE.MathUtils.lerp(-0.08, 0.04, k);
    } else if (p < 0.65) {
      const k = (p - 0.3) / 0.35;
      camX = THREE.MathUtils.lerp(0.0, 1.48, k);
      camY = THREE.MathUtils.lerp(0.14, 0.3, k);
      camZ = THREE.MathUtils.lerp(3.05, 3.35, k);
      lookX = THREE.MathUtils.lerp(0.0, 0.72, k);
      rotY = THREE.MathUtils.lerp(0.12, 1.2, k);
      rotX = THREE.MathUtils.lerp(0.09, 0.24, k);
      rotZ = THREE.MathUtils.lerp(0.04, -0.09, k);
    } else {
      const k = (p - 0.65) / 0.35;
      camX = THREE.MathUtils.lerp(1.48, 0.18, k);
      camY = THREE.MathUtils.lerp(0.3, 0.35, k);
      camZ = THREE.MathUtils.lerp(3.35, 5.65, k);
      lookX = THREE.MathUtils.lerp(0.72, 0.12, k);
      rotY = THREE.MathUtils.lerp(1.2, 2.55, k);
      rotX = THREE.MathUtils.lerp(0.24, 0.16, k);
      rotZ = THREE.MathUtils.lerp(-0.09, -0.05, k);
    }

    targetCamPos.current.set(camX + px * 0.28, camY + py * 0.18, camZ);
    camera.position.lerp(targetCamPos.current, lerpSpeed);

    targetLookAt.current.set(lookX, 0, 0);
    camera.lookAt(targetLookAt.current);

    if (dumbbellRef.current) {
      dumbbellRef.current.rotation.y = rotY + px * 0.32;
      dumbbellRef.current.rotation.x = rotX - py * 0.22;
      dumbbellRef.current.rotation.z = rotZ;
      dumbbellRef.current.position.y = Math.sin(p * Math.PI * 2) * 0.06;
    }

    if (platesRef.current) {
      platesRef.current.position.x = THREE.MathUtils.lerp(2.4, 1.85, p);
      platesRef.current.rotation.y = -0.6 + p * 0.55 + px * 0.12;
    }
  });

  return (
    <>
      <group ref={dumbbellRef}>
        <ProDumbbellModel scale={1.06} />
      </group>
      <group ref={platesRef}>
        <OlympicPlateAssembly position={[0, -0.25, -2.0]} />
      </group>
      <ContactShadows
        position={[0, -1.04, 0]}
        frames={1}
        resolution={256}
        opacity={0.58}
        scale={10}
        blur={2.2}
        far={3.5}
        color="#000000"
      />
    </>
  );
}

interface EquipmentShowcaseCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  isLowPower: boolean;
  reducedMotion: boolean;
  onContextLost: () => void;
}

export function EquipmentShowcaseCanvas({
  scrollProgressRef,
  pointerRef,
  isLowPower,
  reducedMotion,
  onContextLost,
}: EquipmentShowcaseCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(
    typeof document !== 'undefined' ? !document.hidden : true
  );

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setInView(entries[0].isIntersecting);
        }
      },
      { rootMargin: '120px 0px 120px 0px' }
    );
    io.observe(el);

    const onVisibilityChange = () => {
      setTabVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  const isActive = inView && tabVisible;

  return (
    <div ref={hostRef} style={{ width: '100%', height: '100%' }}>
      <Canvas
        frameloop={isActive ? 'always' : 'never'}
        dpr={isLowPower ? [1, 1.2] : [1, 1.75]}
        camera={{ position: [0.28, 0.42, 5.55], fov: 35, near: 0.1, far: 40 }}
        gl={{
          antialias: !isLowPower,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            onContextLost();
          });
        }}
        style={{ width: '100%', height: '100%', touchAction: 'pan-y' }}
      >
        <color attach="background" args={['#0B0B0B']} />
        <fog attach="fog" args={['#0B0B0B', 7, 15]} />
        <StudioLighting sweepProgressRef={scrollProgressRef} />
        <EquipmentChoreographyRig
          scrollProgressRef={scrollProgressRef}
          pointerRef={pointerRef}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </div>
  );
}
