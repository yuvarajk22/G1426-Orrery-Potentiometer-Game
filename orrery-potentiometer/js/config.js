const G = {
  W: 960, H: 600, TOP: 70,
  systems: [], layers: [], inits: [], levels: [], state: null,
  input: { keys: {}, pressed: {}, mouse: null },
};
G.CFG = {
  volts: 12, half: 150,            // supply voltage, beam half length (px)
  slideSpeed: 0.35,                // potentiometer travel per second
  tiltGain: 0.8, gravity: 500, damping: 0.9,
  zone: 35,                        // "centered" distance (px)
  idleDrain: 0.8, slideCost: 8, retroMultiplier: 3,
  trackW: 300,
};
G.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
