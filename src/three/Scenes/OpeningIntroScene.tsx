import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createEquipmentTextures } from '../Materials/equipmentTextures';

interface OpeningIntroSceneProps {
  onContextLost: () => void;
}

/**
 * Lightweight standalone Three.js opening dumbbell scene.
 * Avoids mounting R3F/Drei during critical initial load for rapid FCP/LCP.
 */
export function OpeningIntroScene({ onContextLost }: OpeningIntroSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onContextLost();
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    container.appendChild(canvas);

    const handleLoss = (e: Event) => {
      e.preventDefault();
      onContextLost();
    };
    canvas.addEventListener('webglcontextlost', handleLoss);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0B0B0B');

    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 30);
    camera.position.set(0, 0.18, 4.75);

    const textures = createEquipmentTextures();

    // Lighting rig matching studio look
    const ambient = new THREE.AmbientLight('#e8eaed', 0.35);
    const keyLight = new THREE.DirectionalLight('#f8fafc', 3.4);
    keyLight.position.set(-2.5, 3.6, 3.5);

    const fillLight = new THREE.DirectionalLight('#d4d8df', 1.1);
    fillLight.position.set(2.4, -1.6, 2.8);

    const rimLight = new THREE.SpotLight('#D93838', 38, 14, 0.72, 0.85);
    rimLight.position.set(-3.2, 2.1, -2.5);

    const backRed = new THREE.PointLight('#A91E24', 18, 10);
    backRed.position.set(3.0, -1.4, -2.0);

    scene.add(ambient, keyLight, fillLight, rimLight, backRed);

    // Build dumbbell group
    const group = new THREE.Group();
    const disposables: Array<{ dispose: () => void }> = [textures];

    const handlePts: THREE.Vector2[] = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      const y = -1.05 + t * 2.1;
      const norm = (t - 0.5) * 2;
      const r = 0.145 + 0.035 * Math.cos(norm * Math.PI * 0.55);
      handlePts.push(new THREE.Vector2(r, y));
    }
    const handleGeo = new THREE.LatheGeometry(handlePts, 36);
    handleGeo.rotateZ(Math.PI / 2);

    const headPts = [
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
    const headGeo = new THREE.LatheGeometry(headPts, 42);
    headGeo.rotateZ(Math.PI / 2);

    const knurlGeo = new THREE.CylinderGeometry(0.178, 0.168, 0.72, 32);
    const grooveGeo = new THREE.CylinderGeometry(0.706, 0.706, 0.014, 42);
    const ringGeo = new THREE.TorusGeometry(0.38, 0.0085, 14, 42);

    const steelMat = new THREE.MeshStandardMaterial({
      color: '#cfd4da',
      metalness: 0.92,
      roughness: 0.24,
      bumpMap: textures.brushedMap,
      bumpScale: 0.004,
    });
    const knurlMat = new THREE.MeshStandardMaterial({
      color: '#b8bec6',
      metalness: 0.88,
      roughness: 0.48,
      bumpMap: textures.knurlMap,
      bumpScale: 0.03,
    });
    const rubberMat = new THREE.MeshStandardMaterial({
      color: '#141416',
      metalness: 0.12,
      roughness: 0.76,
      bumpMap: textures.rubberMap,
      bumpScale: 0.014,
    });
    const redMat = new THREE.MeshStandardMaterial({
      color: '#D93838',
      metalness: 0.55,
      roughness: 0.35,
      emissive: new THREE.Color('#4d0b0b'),
      emissiveIntensity: 0.25,
    });

    disposables.push(
      handleGeo,
      headGeo,
      knurlGeo,
      grooveGeo,
      ringGeo,
      steelMat,
      knurlMat,
      rubberMat,
      redMat
    );

    group.add(new THREE.Mesh(handleGeo, steelMat));

    [-0.52, 0.52].forEach((x) => {
      const m = new THREE.Mesh(knurlGeo, knurlMat);
      m.position.x = x;
      m.rotation.z = Math.PI / 2;
      group.add(m);
    });

    [-1.42, 1.42].forEach((x, idx) => {
      const dir = idx === 0 ? -1 : 1;
      const head = new THREE.Mesh(headGeo, rubberMat);
      head.position.x = x;
      group.add(head);

      const groove = new THREE.Mesh(grooveGeo, redMat);
      groove.position.x = x;
      groove.rotation.z = Math.PI / 2;
      group.add(groove);

      const ring = new THREE.Mesh(ringGeo, redMat);
      ring.position.x = x + dir * 0.346;
      ring.rotation.y = Math.PI / 2;
      group.add(ring);
    });

    group.scale.setScalar(0.76);
    scene.add(group);

    let rafId = 0;
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      const s = THREE.MathUtils.clamp(0.76 + elapsed * 0.28, 0.76, 1.0);
      group.scale.setScalar(s);
      group.rotation.y = -0.5 + elapsed * 0.72;
      group.rotation.x = 0.18 + Math.sin(elapsed * 1.4) * 0.05;

      keyLight.position.x = Math.sin(elapsed * 2.2) * 4.2;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    const handleResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('webglcontextlost', handleLoss);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, [onContextLost]);

  return <div ref={containerRef} style={{ width: '100%', height: '100%' }} />;
}
