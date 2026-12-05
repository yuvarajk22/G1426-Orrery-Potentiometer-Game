G.hint = (s) => {
  const b = s.beams[0];
  if (G.retrograde(s)) return 'Retrograde! Slide only if you must.';
  if (Math.abs(b.x) <= G.CFG.zone) return 'Centered. Level the beam gently to hold it there.';
  return b.x > 0 ? 'Crystal is right of center: nudge the knob left (A).' : 'Crystal is left of center: nudge the knob right (D).';
};
G.layers.push((ctx, s) => {
  if (!s || s.level !== 0 || s.mode !== 'play') return;
  ctx.fillStyle = 'rgba(20, 16, 10, 0.9)'; ctx.fillRect(220, 545, 520, 34);
  ctx.fillStyle = '#f4ead5'; ctx.font = '14px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText(G.hint(s), 480, 567);
});
