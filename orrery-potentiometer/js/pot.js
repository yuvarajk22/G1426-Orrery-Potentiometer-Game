// The knob divides the supply: left motor gets pot * V, right motor gets the rest.
G.split = (pot) => [pot * G.CFG.volts, (1 - pot) * G.CFG.volts];
G.trackY = (b) => b.cy + 105;
G.movePot = (s, b, target, dt) => {
  const max = G.CFG.slideSpeed * dt;
  const move = G.clamp(G.clamp(target, 0, 1) - b.pot, -max, max);
  b.pot += move;
  if (G.onSlide) G.onSlide(s, Math.abs(move));
};
G.systems.push((s, dt, input) => {
  const k = input.keys, p = input.pressed || {};
  const step = (p.KeyS || p.ArrowDown || p.Tab ? 1 : 0) - (p.KeyW || p.ArrowUp ? 1 : 0);
  s.selected = (s.selected + step + s.beams.length) % s.beams.length;
  const m = input.mouse;
  if (m) {
    s.beams.forEach((b, i) => {
      if (Math.abs(m.y - G.trackY(b)) < 22 && Math.abs(m.x - b.cx) < G.CFG.trackW / 2 + 12) s.selected = i;
    });
  }
  const b = s.beams[s.selected];
  const dir = (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0);
  if (dir) G.movePot(s, b, b.pot + dir, dt);
  else if (m && Math.abs(m.y - G.trackY(b)) < 40) G.movePot(s, b, (m.x - b.cx) / G.CFG.trackW + 0.5, dt);
});
