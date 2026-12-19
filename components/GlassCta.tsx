'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { GlassButton } from '@/components/liquid-glass/glass-button';

/**
 * A call-to-action link drawn as a Liquid Glass UI button (components/liquid-glass,
 * copied verbatim from liquidglass.onemorethink.dev). Size `lg` is 48px, above the
 * site's 44px minimum target.
 *
 *  primary   — tinted: wine on paper, lilac on black (the one main action)
 *  secondary — tinted: paper with a hairline (a quieter action beside it)
 *  accent    — tinted lilac in both themes (on the dark hero and footer)
 *  veil      — tinted with a light, see-through white (the secondary action on the dark hero)
 *
 * Downloads, feeds and other-site links render a plain <a>; everything else a Next <Link>.
 */
type Variant = 'primary' | 'secondary' | 'accent' | 'veil';

export default function GlassCta({
  href,
  variant = 'primary',
  children,
  className = '',
  download,
  newTab,
  'aria-label': ariaLabel,
}: {
  href: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
  download?: boolean;
  newTab?: boolean;
  'aria-label'?: string;
}) {
  const plain = download || newTab || /^https?:|\.(xml|pdf)$/.test(href);
  const linkProps = {
    href,
    'aria-label': ariaLabel,
    ...(download ? { download: true } : {}),
    ...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {}),
  };
  return (
    <GlassButton
      asChild
      size="lg"
      material="tinted"
      // The kit's buttons never wrap. At 200% text a long label then pushes its
      // column open and clips the text beside it, so a label may wrap and the
      // button grow past its 48px; at normal sizes it stays exactly 48px.
      className={`glass-cta-${variant} !h-auto min-h-12 py-2 !whitespace-normal !shrink max-w-full text-center ${className}`.trim()}
    >
      {plain ? <a {...linkProps}>{children}</a> : <Link {...linkProps}>{children}</Link>}
    </GlassButton>
  );
}
