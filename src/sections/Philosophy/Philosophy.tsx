import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import './Philosophy.css';

gsap.registerPlugin(ScrollTrigger);

export function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.jn-philosophy__word--1',
        { color: '#3b3b3b', y: 14 },
        {
          color: '#F5F5F5',
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 78%',
            end: 'top 44%',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        '.jn-philosophy__word--2',
        { color: '#3b3b3b', y: 14 },
        {
          color: '#F5F5F5',
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 62%',
            end: 'top 28%',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        '.jn-philosophy__word--3',
        { color: '#4d1b1b', y: 14 },
        {
          color: '#D93838',
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 48%',
            end: 'top 14%',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="section-shell section-shell--alt jn-philosophy"
      aria-label="Training Ethos"
    >
      <div className="container jn-philosophy__inner">
        <span className="section-kicker">05 · TRAINING ETHOS</span>
        <div className="jn-philosophy__stack">
          <p className="jn-philosophy__word jn-philosophy__word--1">DISCIPLINE.</p>
          <p className="jn-philosophy__word jn-philosophy__word--2">CONSISTENCY.</p>
          <p className="jn-philosophy__word jn-philosophy__word--3 jn-philosophy__word--red">
            STRENGTH.
          </p>
        </div>
      </div>
    </section>
  );
}
