// The resource: motors sip charge, sliding costs more, sliding in retrograde costs triple.
G.onSlide = (s, travel) => {
  const cost = G.CFG.slideCost * (G.retrograde(s) ? G.CFG.retroMultiplier : 1);
  s.charge = Math.max(0, s.charge - travel * cost);
};
G.systems.push((s, dt) => {
  s.charge = Math.max(0, s.charge - G.CFG.idleDrain * dt);
  if (s.charge <= 0) G.lose(s, 'The power cell is drained.');
});
