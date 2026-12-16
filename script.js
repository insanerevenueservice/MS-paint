
const canvas = document.querySelector('canvas');
const context = canvas.getContext('2d');

let isDrawing = false;
let lastX = 0;
let lastY = 0;

function getPosition(event) {
  const rect = canvas.getBoundingClientRect();

  return {
    x: (event.clientX - rect.left) * canvas.width / rect.width,
    y: (event.clientY - rect.top) * canvas.height / rect.height
  };
}

canvas.addEventListener('pointerdown', (event) => {
  isDrawing = true;
  canvas.setPointerCapture(event.pointerId);

  const position = getPosition(event);
  lastX = position.x;
  lastY = position.y;
});

canvas.addEventListener('pointermove', (event) => {
  if (!isDrawing) return;

  const position = getPosition(event);

  context.beginPath();
  context.lineWidth = 4;
  context.lineCap = 'round';
  context.strokeStyle = 'black';
  context.moveTo(lastX, lastY);
  context.lineTo(position.x, position.y);
  context.stroke();

  lastX = position.x;
  lastY = position.y;
});

canvas.addEventListener('pointerup', () => {
  isDrawing = false;
});

canvas.addEventListener('pointercancel', () => {
  isDrawing = false;
});
