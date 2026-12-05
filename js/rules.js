G.systems.push((s, dt) => {
  for (const b of s.beams) {
    if (Math.abs(b.x) <= G.CFG.zone) b.progress = Math.min(s.def.goal, b.progress + dt);
  }
  if (s.beams.every((b) => b.progress >= s.def.goal)) {
    s.mode = 'won';
    s.message = 'Orrery aligned in ' + s.time.toFixed(1) + ' s with ' + Math.round(s.charge) + '% charge.';
  } else if (s.time >= s.def.limit) G.lose(s, 'The conjunction passed before alignment.');
});
G.layers.push((ctx, s) => {
  if (!s) return;
  for (const b of s.beams) {
    ctx.fillStyle = '#4a3b1f'; ctx.fillRect(b.cx - 90, b.cy + 66, 180, 10);
    ctx.fillStyle = '#80ed99'; ctx.fillRect(b.cx - 90, b.cy + 66, 180 * b.progress / s.def.goal, 10);
  }
});
