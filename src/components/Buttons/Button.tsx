import {
  useRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type ReactNode,
} from 'react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '../../utils/cn';
import './Button.css';

type Variant = 'primary' | 'secondary' | 'accent';
type Size = 'sm' | 'md' | 'lg';

interface SharedButtonProps {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  showArrow?: boolean;
  magnetic?: boolean;
  className?: string;
  children: ReactNode;
}

type AnchorButtonProps = SharedButtonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type NativeButtonProps = SharedButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type ButtonProps = AnchorButtonProps | NativeButtonProps;

export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  showArrow = true,
  magnetic = true,
  className,
  children,
  ...rest
}: ButtonProps) {
  const elRef = useRef<HTMLAnchorElement | HTMLButtonElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!magnetic || window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const target = elRef.current;
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const offsetX = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const offsetY = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    target.style.transform = `translate3d(${offsetX.toFixed(2)}px, ${offsetY.toFixed(2)}px, 0)`;
  };

  const handleMouseLeave = () => {
    const target = elRef.current;
    if (target) {
      target.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  const classes = cn('jn-btn', `jn-btn--${variant}`, `jn-btn--${size}`, className);

  const content = (
    <>
      <span className="jn-btn__label">{children}</span>
      {icon ? (
        <span className="jn-btn__icon" aria-hidden="true">
          {icon}
        </span>
      ) : (
        showArrow && (
          <span className="jn-btn__icon" aria-hidden="true">
            <ArrowUpRight size={size === 'sm' ? 15 : 17} strokeWidth={2.2} />
          </span>
        )
      )}
    </>
  );

  if ('href' in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest;
    return (
      <a
        ref={(node) => {
          elRef.current = node;
        }}
        href={href}
        className={classes}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        {...anchorProps}
      >
        {content}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      ref={(node) => {
        elRef.current = node;
      }}
      type={buttonProps.type ?? 'button'}
      className={classes}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...buttonProps}
    >
      {content}
    </button>
  );
}
