G.systems.push((s, dt) => {
  for (const b of s.beams) {
    b.v += (G.CFG.gravity * Math.sin(b.tilt) - G.CFG.damping * b.v) * dt;
    b.x += b.v * dt;
    if (Math.abs(b.x) > G.CFG.half) return G.lose(s, 'The crystal rolled off and shattered.');
  }
});
G.layers.push((ctx, s) => {
  if (!s) return;
  for (const b of s.beams) {
    ctx.save(); ctx.translate(b.cx, b.cy); ctx.rotate(b.tilt); ctx.translate(G.clamp(b.x, -G.CFG.half, G.CFG.half), -18);
    ctx.fillStyle = '#9bf6ff'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(12, 0); ctx.lineTo(0, 14); ctx.lineTo(-12, 0); ctx.closePath();
    ctx.fill(); ctx.stroke(); ctx.restore();
  }
});
