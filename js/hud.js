G.layers.push((ctx, s) => {
  if (!s) return;
  ctx.fillStyle = '#14100a'; ctx.fillRect(0, 0, G.W, G.TOP);
  ctx.textAlign = 'left'; ctx.font = 'bold 15px sans-serif'; ctx.fillStyle = '#ffd166';
  ctx.fillText(s.def.name, 16, 28);
  ctx.font = '13px sans-serif'; ctx.fillStyle = '#f4ead5';
  ctx.fillText('Time left ' + Math.max(0, Math.ceil(s.def.limit - s.time)) + ' s', 16, 52);
  ctx.fillText('Charge ' + Math.round(s.charge) + '%', 270, 28);
  ctx.strokeStyle = '#cda434'; ctx.lineWidth = 1; ctx.strokeRect(270, 38, 220, 16);
  ctx.fillStyle = s.charge < 25 ? '#ef476f' : '#80ed99'; ctx.fillRect(272, 40, 216 * s.charge / 100, 12);
  const t = G.cycleTime(s), retro = G.retrograde(s);
  const wait = t === null ? s.def.calm - s.time + s.def.cycle - s.def.retro : (retro ? s.def.cycle - t : s.def.cycle - s.def.retro - t);
  ctx.fillStyle = retro ? '#ef476f' : '#f4ead5';
  ctx.fillText(retro ? 'RETROGRADE: sliding costs x3 (' + Math.ceil(wait) + ' s)' : 'Retrograde in ' + Math.ceil(wait) + ' s', 530, 28);
  ctx.fillStyle = '#a8873a'; ctx.fillText('R restart   P pause   1/2 level', 530, 52);
});
