G.control = () => {
  const p = G.input.pressed, s = G.state;
  if (s.mode === 'title') { if (p.Enter || p.Click) s.mode = 'play'; return; }
  if (p.KeyR) G.load(s.level);
  else if (p.Digit1) G.load(0);
  else if (p.Digit2 && G.levels[1]) G.load(1);
  else if (p.KeyP && (s.mode === 'play' || s.mode === 'paused')) s.mode = s.mode === 'play' ? 'paused' : 'play';
  else if ((p.Enter || p.Click) && s.mode === 'won') G.load((s.level + 1) % G.levels.length);
  else if ((p.Enter || p.Click) && s.mode === 'lost') G.load(s.level);
};
