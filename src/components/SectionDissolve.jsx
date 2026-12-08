import React from 'react';

/* Gradient dissolve between two page surfaces — no hard line where the
   colour changes. `from` / `to` are surface names: base, muted or ink.
   The colours come from --dissolve-* variables, so the strip follows the
   light/dark theme automatically. Place between two sections whose
   backgrounds differ, or before the footer. */
const TONES = {
  base: 'var(--dissolve-base)',
  muted: 'var(--dissolve-muted)',
  ink: 'var(--dissolve-ink)',
};

export default function SectionDissolve({ from = 'base', to = 'muted' }) {
  return (
    <div
      aria-hidden="true"
      className="h-12 sm:h-16"
      style={{ background: `linear-gradient(to bottom, ${TONES[from]}, ${TONES[to]})` }}
    />
  );
}
