const graduateAnchors = /^#(?:curriculum|research|term-[1-8])$/;
if (graduateAnchors.test(location.hash)) {
  location.replace('graduate.html' + location.hash);
}

const canvas = document.querySelector('canvas');
const context = canvas.getContext('2d');
if (context) {
  const {width, height} = canvas;
  const palette = getComputedStyle(canvas);
  context.fillStyle = palette.getPropertyValue('--ink').trim();
  context.fillRect(0, 0, width, height);

  context.strokeStyle = '#544742';
  context.lineWidth = 1;
  context.beginPath();
  for (let x = 24; x < width; x += 28) {
    context.moveTo(x, 0);
    context.lineTo(x, height);
  }
  for (let y = 12; y < height; y += 28) {
    context.moveTo(0, y);
    context.lineTo(width, y);
  }
  context.stroke();

  // Project a softened inverse-distance potential onto the canvas.
  function point(x, y) {
    const potential = -1 / Math.sqrt(x * x + y * y + 0.34);
    return [360 + 59 * (x - y), 201 + 27 * (x + y) - 97 * potential];
  }

  for (const axis of [0, 1]) {
    for (let line = -8; line <= 8; line++) {
      context.beginPath();
      for (let sample = 0; sample <= 96; sample++) {
        const moving = -2.6 + 5.2 * sample / 96;
        const fixed = 2.6 * line / 8;
        const [x, y] = axis === 0 ? point(moving, fixed) : point(fixed, moving);
        if (sample === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.strokeStyle = axis === 0 ? palette.getPropertyValue('--sunburst-orange').trim() : '#ffc481';
      context.lineWidth = line === 0 ? 2 : 1.2;
      context.stroke();
    }
  }
}
