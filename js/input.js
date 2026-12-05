G.bind = (canvas) => {
  const block = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'];
  window.addEventListener('keydown', (e) => {
    if (block.includes(e.code)) e.preventDefault();
    if (!e.repeat) G.input.pressed[e.code] = true;
    G.input.keys[e.code] = true;
  });
  window.addEventListener('keyup', (e) => { G.input.keys[e.code] = false; });
  window.addEventListener('blur', () => { G.input.keys = {}; G.input.mouse = null; });
  const at = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) * G.W / r.width, y: (e.clientY - r.top) * G.H / r.height };
  };
  canvas.addEventListener('mousedown', (e) => { canvas.focus(); G.input.pressed.Click = true; G.input.mouse = at(e); });
  canvas.addEventListener('mousemove', (e) => { if (G.input.mouse) G.input.mouse = at(e); });
  window.addEventListener('mouseup', () => { G.input.mouse = null; });
};
