// Planetary arms turn forward, then run backwards for part of every cycle (retrograde).
G.cycleTime = (s) => (s.time < s.def.calm ? null : (s.time - s.def.calm) % s.def.cycle);
G.retrograde = (s) => { const t = G.cycleTime(s); return t !== null && t >= s.def.cycle - s.def.retro; };
G.systems.unshift((s, dt) => {
  if (s.time < s.def.calm) return;
  const dir = G.retrograde(s) ? -1 : 1;
  for (const b of s.beams) {
    b.arm += dir * s.def.armSpeed * dt;
    const target = s.def.amp * Math.sin(b.arm);
    b.bias += G.clamp(target - b.bias, -0.08 * dt, 0.08 * dt);
  }
});
G.layers.push((ctx, s) => {
  if (!s) return;
  const retro = G.retrograde(s);
  for (const b of s.beams) {
    const px = b.cx, py = b.cy - 85, ex = px + Math.cos(b.arm) * 42, ey = py + Math.sin(b.arm) * 24;
    ctx.strokeStyle = retro ? '#ef476f' : '#cda434'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(ex, ey); ctx.stroke();
    ctx.fillStyle = retro ? '#ef476f' : '#ffd166';
    ctx.beginPath(); ctx.arc(ex, ey, 9, 0, 7); ctx.fill();
  }
});
