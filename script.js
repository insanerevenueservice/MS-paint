const canvas = document.querySelector('canvas');
const context = canvas.getContext('2d');

context.fillStyle = 'white';
context.fillRect(0, 0, canvas.width, canvas.height);
let isDrawing = false;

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

  context.fillStyle = 'black';
 context.beginPath();
context.arc(event.offsetX, event.offsetY, 2, 0, Math.PI * 2);
context.fill();
});
let lastX = 0;
let lastY = 0;
