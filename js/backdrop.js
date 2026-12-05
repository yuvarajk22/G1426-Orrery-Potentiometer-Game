G.layers.push((ctx, s) => {
  ctx.fillStyle = '#1d170d'; ctx.fillRect(0, 0, G.W, G.H);
  ctx.strokeStyle = 'rgba(205, 164, 52, 0.18)'; ctx.lineWidth = 2;
  for (let r = 60; r <= 480; r += 70) { ctx.beginPath(); ctx.arc(480, 335, r, 0, 7); ctx.stroke(); }
  const t = s ? s.time : 0;
  ctx.fillStyle = 'rgba(205, 164, 52, 0.45)';
  for (let i = 1; i <= 6; i++) {
    const a = t * 0.3 / i + i * 1.7, r = 60 + i * 70;
    ctx.beginPath(); ctx.arc(480 + Math.cos(a) * r, 335 + Math.sin(a) * r, 5 + i, 0, 7); ctx.fill();
  }
});
