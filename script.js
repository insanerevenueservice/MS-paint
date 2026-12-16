
const canvas = document.querySelector('canvas');
const context = canvas.getContext('2d');

let isDrawing = false;
let lastX = 0;
let lastY = 0;

context.fillStyle = 'white';
context.fillRect(0, 0, canvas.width, canvas.height);

canvas.addEventListener('mousedown', (event) => {
  isDrawing = true;
  lastX = event.offsetX;
  lastY = event.offsetY;
});

canvas.addEventListener('mouseup', () => {
  isDrawing = false;
});

canvas.addEventListener('mouseleave', () => {
  isDrawing = false;
});

canvas.addEventListener('mousemove', (event) => {
  if (!isDrawing) return;

  context.beginPath();
  context.lineWidth = 4;
  context.lineCap = 'round';
  context.strokeStyle = 'black';

  context.moveTo(lastX, lastY);
  context.lineTo(event.offsetX, event.offsetY);
  context.stroke();

  lastX = event.offsetX;
  lastY = event.offsetY;
});
