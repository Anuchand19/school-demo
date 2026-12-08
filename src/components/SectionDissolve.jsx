import React from 'react';

/* Gradient dissolve between two page surfaces — no hard line where the
   colour changes. `from` / `to` are surface names: base, muted or ink.
   The colours come from --dissolve-* variables, so the strip follows the
   light/dark theme automatically. The fade is eased (multi-stop, mixed in
   oklab) and tall enough that the transition reads clean, in light and
   dark mode. Place between two sections whose backgrounds differ, or
   before the footer. */
const TONES = {
  base: 'var(--dissolve-base)',
  muted: 'var(--dissolve-muted)',
  ink: 'var(--dissolve-ink)',
};

export default function SectionDissolve({ from = 'base', to = 'muted' }) {
  const a = TONES[from];
  const b = TONES[to];
  return (
    <div
      aria-hidden="true"
      className="h-16 sm:h-24"
      style={{
        background: `linear-gradient(to bottom, ${a} 0%, color-mix(in oklab, ${a} 82%, ${b}) 28%, color-mix(in oklab, ${a} 55%, ${b}) 52%, color-mix(in oklab, ${a} 26%, ${b}) 76%, ${b} 100%)`,
      }}
    />
  );
}
