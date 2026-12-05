G.layers.push((ctx, s) => {
  if (!s || s.mode === 'play') return;
  const text = {
    title: ['ORRERY POTENTIOMETER', 'Split the voltage to keep the crystal centered until the bar fills.',
      'Slide A/D or drag the knob   Switch beam W/S or Tab', 'Press Enter or click to start'],
    paused: ['PAUSED', '', '', 'Press P to resume'],
    won: ['ALIGNMENT COMPLETE', s.message, '', 'Enter / click: next level    R: replay'],
    lost: ['ALIGNMENT FAILED', s.message, '', 'Enter / click / R: restart'],
  }[s.mode];
  ctx.fillStyle = 'rgba(20, 16, 10, 0.93)'; ctx.fillRect(160, 190, 640, 220);
  ctx.textAlign = 'center';
  text.forEach((line, i) => {
    ctx.fillStyle = i === 0 ? '#ffd166' : '#f4ead5';
    ctx.font = i === 0 ? 'bold 30px sans-serif' : '15px sans-serif';
    ctx.fillText(line, 480, 240 + i * 46);
  });
});
