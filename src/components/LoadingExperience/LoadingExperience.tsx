import { Suspense, lazy, useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';
import { WebGLErrorBoundary } from '../ErrorBoundary/WebGLErrorBoundary';
import { Wordmark } from '../Wordmark/Wordmark';
import './LoadingExperience.css';

const OpeningIntroScene = lazy(() =>
  import('../../three/Scenes/OpeningIntroScene').then((m) => ({
    default: m.OpeningIntroScene,
  }))
);

interface LoadingExperienceProps {
  onComplete: () => void;
}

const INTRO_STORAGE_KEY = 'jn-fit-gym-intro-seen';

export function LoadingExperience({ onComplete }: LoadingExperienceProps) {
  const reducedMotion = useReducedMotion();
  const { supported: webglSupported, isLowPower } = useWebGLSupport();
  const [contextLost, setContextLost] = useState(false);

  const [shouldRender, setShouldRender] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
      return !sessionStorage.getItem(INTRO_STORAGE_KEY);
    } catch {
      return false;
    }
  });

  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!shouldRender) {
      onComplete();
      return;
    }

    // Fast 1.4s maximum sequence so FCP/LCP remain well within Core Web Vitals budgets
    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, 1150);

    const finishTimer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
      } catch {
        // Ignore storage restrictions
      }
      setShouldRender(false);
      onComplete();
    }, 1520);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(finishTimer);
    };
  }, [shouldRender, onComplete]);

  const handleSkip = () => {
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // Ignore storage restrictions
    }
    setExiting(true);
    window.setTimeout(() => {
      setShouldRender(false);
      onComplete();
    }, 240);
  };

  if (!shouldRender || reducedMotion) return null;

  const canUseWebGL = webglSupported && !isLowPower && !contextLost;

  return (
    <div
      className={`jn-intro ${exiting ? 'jn-intro--exiting' : ''}`}
      role="status"
      aria-label="JN FIT&GYM Opening Experience"
    >
      <div className="jn-intro__canvas" aria-hidden="true">
        {canUseWebGL ? (
          <WebGLErrorBoundary fallback={<div className="jn-intro__fallback-glow" />}>
            <Suspense fallback={<div className="jn-intro__fallback-glow" />}>
              <OpeningIntroScene onContextLost={() => setContextLost(true)} />
            </Suspense>
          </WebGLErrorBoundary>
        ) : (
          <div className="jn-intro__fallback-glow" />
        )}
      </div>

      <div className="jn-intro__overlay">
        <div className="jn-intro__brand">
          <Wordmark size="hero" showTag />
          <div className="jn-intro__sweep" aria-hidden="true">
            <span className="jn-intro__sweep-bar" />
          </div>
        </div>

        <button type="button" className="jn-intro__skip" onClick={handleSkip}>
          SKIP INTRO
        </button>
      </div>
    </div>
  );
}
