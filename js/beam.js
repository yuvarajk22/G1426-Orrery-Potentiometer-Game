// Positive tilt = right end down. The arm's load shifts the balance point (bias).
G.targetTilt = (b) => (b.pot - 0.5 - b.bias) * G.CFG.tiltGain;
G.systems.push((s, dt) => {
  for (const b of s.beams) b.tilt += (G.targetTilt(b) - b.tilt) * Math.min(1, dt * 6);
});
G.layers.push((ctx, s) => {
  if (!s) return;
  const L = G.CFG.half;
  for (const b of s.beams) {
    ctx.fillStyle = '#8a6d2f';
    ctx.beginPath(); ctx.moveTo(b.cx, b.cy); ctx.lineTo(b.cx - 22, b.cy + 50); ctx.lineTo(b.cx + 22, b.cy + 50); ctx.fill();
    ctx.save(); ctx.translate(b.cx, b.cy); ctx.rotate(b.tilt);
    ctx.fillStyle = 'rgba(128, 237, 153, 0.35)'; ctx.fillRect(-G.CFG.zone, -9, G.CFG.zone * 2, 5);
    ctx.fillStyle = '#cda434'; ctx.fillRect(-L, -4, L * 2, 8);
    G.split(b.pot).forEach((volts, side) => {
      const x = side ? L : -L;
      ctx.fillStyle = '#6c757d'; ctx.fillRect(x - 13, 4, 26, 22);
      ctx.strokeStyle = '#f4ead5'; ctx.lineWidth = 2;
      const a = s.time * volts;
      ctx.beginPath(); ctx.moveTo(x - Math.cos(a) * 10, 15 - Math.sin(a) * 10);
      ctx.lineTo(x + Math.cos(a) * 10, 15 + Math.sin(a) * 10); ctx.stroke();
    });
    ctx.restore();
  }
});
