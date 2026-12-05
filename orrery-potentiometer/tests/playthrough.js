// Headless test: an autopilot with a reaction delay plays both levels using only game inputs.
const fs = require('fs'), vm = require('vm'), path = require('path'), assert = require('assert');
const root = path.join(__dirname, '..');
const files = [...fs.readFileSync(path.join(root, 'index.html'), 'utf8').matchAll(/src="([^"]+)"/g)].map((m) => m[1]);
const ctx = vm.createContext({});
vm.runInContext(files.map((f) => fs.readFileSync(path.join(root, f), 'utf8')).join('\n') + '\nthis.G = G;', ctx);
const G = ctx.G, DT = 1 / 60;

function play(level) {
  G.load(level);
  const s = G.state;
  let keys = {};
  for (let i = 0; s.mode === 'play'; i++) {
    const pressed = {};
    if (i % 12 === 0) { // decide five times a second
      const need = s.beams.map((b) => {
        const tilt = -(0.9 * b.x + 1.1 * b.v) / G.CFG.gravity;
        return G.clamp(0.5 + b.bias + tilt / G.CFG.tiltGain, 0, 1) - b.pot;
      });
      const worst = Math.abs(need[need.length - 1]) > Math.abs(need[0]) ? need.length - 1 : 0;
      if (worst !== s.selected) pressed.Tab = true;
      keys = Math.abs(need[worst]) < 0.02 ? {} : { [need[worst] > 0 ? 'KeyD' : 'KeyA']: true };
    }
    G.step(DT, { keys, pressed, mouse: null });
  }
  return s;
}
const [l, r] = G.split(0.75);
assert.ok(l === 9 && r === 3, 'voltage division');
for (const level of [0, 1]) {
  const s = play(level);
  console.log(s.def.name, '->', s.mode, s.message);
  assert.strictEqual(s.mode, 'won');
}
for (const level of [0, 1]) {
  G.load(level);
  for (let i = 0; i < 60 * 120; i++) G.step(DT, { keys: {}, pressed: {} });
  assert.strictEqual(G.state.mode, 'lost', 'idle player must lose');
}
G.load(0);
assert.strictEqual(G.state.mode, 'play', 'restart');
console.log('All checks passed');
