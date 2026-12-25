import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ASSETS } from '../../config/assets';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';
import { WebGLErrorBoundary } from '../../components/ErrorBoundary/WebGLErrorBoundary';
import { ImageReveal } from '../../components/ImageReveal/ImageReveal';
import './Equipment.css';

gsap.registerPlugin(ScrollTrigger);

const EquipmentShowcaseCanvas = lazy(() =>
  import('../../three/Scenes/EquipmentShowcaseCanvas').then((m) => ({
    default: m.EquipmentShowcaseCanvas,
  }))
);

const STAGES = [
  {
    key: 'precision',
    index: '01',
    title: 'PRECISION.',
    copy: 'Diamond-knurled stainless steel grips balanced for steady control across heavy pressing and pulling sets.',
  },
  {
    key: 'power',
    index: '02',
    title: 'POWER.',
    copy: 'Beveled matte-black urethane heads and calibrated Olympic plates built to absorb serious training volume.',
  },
  {
    key: 'performance',
    index: '03',
    title: 'PERFORMANCE.',
    copy: 'Every rep counts — from your warm-up bar to your final working set.',
  },
] as const;

export function Equipment() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });

  const reducedMotion = useReducedMotion();
  const { supported: webglSupported, isLowPower } = useWebGLSupport();
  const [contextLost, setContextLost] = useState(false);
  const [activeStageIndex, setActiveStageIndex] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 75%',
      end: 'bottom 35%',
      scrub: true,
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress;
        const idx = self.progress < 0.34 ? 0 : self.progress < 0.68 ? 1 : 2;
        setActiveStageIndex((prev) => (prev === idx ? prev : idx));
      },
    });

    return () => {
      trigger.kill();
    };
  }, [reducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    pointerRef.current = { x: Math.max(-1, Math.min(1, nx)), y: Math.max(-1, Math.min(1, ny)) };
  };

  const handlePointerLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
  };

  const use3D = webglSupported && !reducedMotion && !contextLost;

  const fallbackVisual = (
    <div className="jn-equipment__fallback">
      <img
        src={ASSETS.equipment.macro.src}
        srcSet={ASSETS.equipment.macro.srcSet}
        sizes="(max-width: 960px) 100vw, 55vw"
        width={ASSETS.equipment.macro.width}
        height={ASSETS.equipment.macro.height}
        alt={ASSETS.equipment.macro.alt}
        loading="eager"
        decoding="async"
      />
    </div>
  );

  return (
    <section id="equipment" ref={sectionRef} className="section-shell jn-equipment">
      <div className="container">
        <header className="jn-equipment__header">
          <div className="jn-equipment__title-col">
            <span className="section-kicker">02 · HARDWARE STUDY</span>
            <h2 className="display-heading jn-equipment__heading">
              <span>BUILT FOR</span> <span className="display-heading--red">PERFORMANCE.</span>
            </h2>
          </div>

          <p className="jn-equipment__lead">
            Every rep counts. Scroll or move across the frame to inspect knurling, weight mass and
            balance.
          </p>
        </header>

        <div className="jn-equipment__showcase">
          <div
            className="jn-equipment__stage"
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            aria-label="Interactive 3D Dumbbell and Olympic Plate Showcase"
          >
            {use3D ? (
              <WebGLErrorBoundary fallback={fallbackVisual}>
                <Suspense fallback={fallbackVisual}>
                  <EquipmentShowcaseCanvas
                    scrollProgressRef={scrollProgressRef}
                    pointerRef={pointerRef}
                    isLowPower={isLowPower}
                    reducedMotion={reducedMotion}
                    onContextLost={() => setContextLost(true)}
                  />
                </Suspense>
              </WebGLErrorBoundary>
            ) : (
              fallbackVisual
            )}
          </div>

          <div className="jn-equipment__narrative">
            <div className="jn-equipment__pillars">
              {STAGES.map((stage, index) => {
                const isActive = index === activeStageIndex;
                return (
                  <button
                    key={stage.key}
                    type="button"
                    className={`jn-equipment__pillar ${
                      isActive ? 'jn-equipment__pillar--active' : ''
                    }`}
                    onClick={() => {
                      setActiveStageIndex(index);
                      scrollProgressRef.current = index === 0 ? 0.16 : index === 1 ? 0.5 : 0.88;
                    }}
                  >
                    <div className="jn-equipment__pillar-head">
                      <span className="jn-equipment__pillar-idx">{stage.index}</span>
                      <h3 className="jn-equipment__pillar-title">{stage.title}</h3>
                    </div>
                    <p className="jn-equipment__pillar-copy">{stage.copy}</p>
                  </button>
                );
              })}
            </div>

            <p className="jn-equipment__disclaimer">
              Illustrative 3D &amp; macro photography study. Contact JN FIT&amp;GYM directly for
              current gym floor equipment specifications.
            </p>
          </div>
        </div>

        <div className="jn-equipment__diptych">
          <ImageReveal
            asset={ASSETS.equipment.macro}
            className="jn-equipment__macro-frame"
            sizes="(max-width: 768px) 100vw, 48vw"
          />
          <ImageReveal
            asset={ASSETS.equipment.plates}
            className="jn-equipment__macro-frame"
            sizes="(max-width: 768px) 100vw, 48vw"
          />
        </div>
      </div>
    </section>
  );
}
