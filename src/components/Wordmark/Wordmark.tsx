import { cn } from '../../utils/cn';
import './Wordmark.css';

interface WordmarkProps {
  size?: 'nav' | 'hero' | 'footer';
  showTag?: boolean;
  className?: string;
}

export function Wordmark({ size = 'nav', showTag = false, className }: WordmarkProps) {
  return (
    <span className={cn('jn-wordmark', `jn-wordmark--${size}`, className)}>
      <span className="jn-wordmark__main">
        <span className="jn-wordmark__jn">JN</span>
        <span className="jn-wordmark__fit">FIT</span>
        <span className="jn-wordmark__amp" aria-hidden="true">
          &amp;
        </span>
        <span className="jn-wordmark__gym">GYM</span>
      </span>
      {showTag && <span className="jn-wordmark__tag">SECUNDERABAD</span>}
      <span className="sr-only">JN FIT&amp;GYM</span>
    </span>
  );
}
