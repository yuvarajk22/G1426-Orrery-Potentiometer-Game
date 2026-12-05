G.layers.push((ctx, s) => {
  if (!s) return;
  s.beams.forEach((b, i) => {
    const y = G.trackY(b), w = G.CFG.trackW, [vl, vr] = G.split(b.pot);
    ctx.fillStyle = '#4a3b1f'; ctx.fillRect(b.cx - w / 2, y - 4, w, 8);
    ctx.fillStyle = i === s.selected ? '#ffd166' : '#a8873a';
    ctx.fillRect(b.cx - w / 2 + b.pot * w - 8, y - 14, 16, 28);
    ctx.fillStyle = '#f4ead5'; ctx.font = '13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('L ' + vl.toFixed(1) + ' V    |    R ' + vr.toFixed(1) + ' V', b.cx, y + 34);
  });
});
