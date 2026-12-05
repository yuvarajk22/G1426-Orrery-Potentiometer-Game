G.levels[0] = {
  name: 'Level 1: Tutorial Room',
  beams: [{ cx: 480, cy: 320, start: 60, phase: 0 }],
  amp: 0.1, armSpeed: 0.55, calm: 10, cycle: 8, retro: 2.5,
  goal: 12, limit: 70,
};
G.inits.push((s) => {
  s.selected = 0; s.charge = 100;
  s.beams = s.def.beams.map((b) => ({
    ...b, pot: 0.5, x: b.start, v: 0, tilt: 0, progress: 0, bias: 0, arm: b.phase,
  }));
});
