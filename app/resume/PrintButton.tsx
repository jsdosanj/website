'use client';

import Icon from '@/components/Icon';
import { GlassButton } from '@/components/liquid-glass/glass-button';

/**
 * Print is a browser capability, not a link, so this is the one control on the
 * page that genuinely needs a client component. It renders nothing without JS —
 * a dead "Print" button would be worse than no button, and every browser
 * already has ⌘P.
 */
export default function PrintButton() {
  return (
    <GlassButton size="lg" material="tinted" className="glass-cta-primary !h-auto min-h-12 py-2 !whitespace-normal max-w-full text-center" onClick={() => window.print()}>
      <Icon name="file" size={16} /> Print / Save as PDF
    </GlassButton>
  );
}
