import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ImageAsset } from '../../types';
import { cn } from '../../utils/cn';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface ImageRevealProps {
  asset: ImageAsset;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
  parallax?: boolean;
}

export function ImageReveal({
  asset,
  className,
  imgClassName,
  priority = true,
  sizes = '(max-width: 768px) 100vw, 50vw',
  parallax = false,
}: ImageRevealProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const img = imgRef.current;
    if (!wrapper || !img || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wrapper,
        { clipPath: 'inset(4% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top 98%',
            once: true,
          },
        }
      );

      if (parallax) {
        gsap.fromTo(
          img,
          { scale: 1.06, yPercent: -2.5 },
          {
            scale: 1.01,
            yPercent: 2.5,
            ease: 'none',
            scrollTrigger: {
              trigger: wrapper,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      }
    }, wrapperRef);

    return () => ctx.revert();
  }, [parallax, reducedMotion]);

  return (
    <div ref={wrapperRef} className={cn('cinema-photo-frame', className)}>
      <img
        ref={imgRef}
        src={asset.src}
        srcSet={asset.srcSet}
        sizes={sizes}
        width={asset.width}
        height={asset.height}
        alt={asset.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        className={imgClassName}
      />
    </div>
  );
}
