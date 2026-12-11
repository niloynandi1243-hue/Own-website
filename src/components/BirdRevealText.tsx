import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { useApp } from '../contexts/AppContext';

/**
 * Wraps headings or intro banners so whenever the visitor enters or switches to a page
 * (as the bird sweeps across), the text smoothly unfurls/reveals into view while keeping
 * Bengali conjunct characters crisp and intact.
 */
export function BirdRevealText({
  children,
  className = '',
  delay = 0.16,
  as = 'div',
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'h1' | 'h2' | 'p' | 'span';
}) {
  const { route, lang, birdEnabled } = useApp();
  const Tag = motion[as];

  return (
    <Tag
      key={`${route}-${lang}`}
      initial={{ opacity: 0, y: 10, clipPath: 'inset(0 100% 0 0)' }}
      animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0% 0 0)' }}
      transition={{
        duration: birdEnabled ? 0.72 : 0.25,
        delay: birdEnabled ? delay : 0.04,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </Tag>
  );
}
