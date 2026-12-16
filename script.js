const canvas = document.querySelector('#paint-canvas');
const context = canvas.getContext('2d');

const toolButtons = document.querySelectorAll('[data-tool]');
const colourButtons = document.querySelectorAll('[data-color]');
const brushSizeInput = document.querySelector('#brush-size');
const sizeValue = document.querySelector('#size-value');
const clearButton = document.querySelector('#clear-canvas');
const saveButton = document.querySelector('#save-image');
const status = document.querySelector('#status');
const currentColourName = document.querySelector('#current-color-name');

let activeTool = 'pencil';
let currentColour = '#000000';
let brushSize = Number(brushSizeInput.value);
let isDrawing = false;
let lastPoint = null;

function setStatus(message) {
  status.textContent = message;
}

function getCanvasPoint(event) {
  const rect = canvas.getBoundingClientRect();

  return {
    x: (event.clientX - rect.left) * (canvas.width / rect.width),
    y: (event.clientY - rect.top) * (canvas.height / rect.height)
  };
}

function drawDot(point) {
  context.beginPath();
  context.fillStyle = activeTool === 'eraser' ? '#ffffff' : currentColour;
  context.arc(point.x, point.y, Math.max(brushSize / 2, 0.5), 0, Math.PI * 2);
  context.fill();
}

function drawLine(from, to) {
  context.beginPath();
  context.lineWidth = activeTool === 'eraser' ? brushSize * 3 : brushSize;
  context.lineCap = 'round';
  context.lineJoin = 'round';
  context.strokeStyle = activeTool === 'eraser' ? '#ffffff' : currentColour;
  context.moveTo(from.x, from.y);
  context.lineTo(to.x, to.y);
  context.stroke();
}

function startDrawing(event) {
  if (event.button !== 0) return;

  event.preventDefault();
  isDrawing = true;
  canvas.setPointerCapture(event.pointerId);
  lastPoint = getCanvasPoint(event);
  drawDot(lastPoint);
}

function continueDrawing(event) {
  if (!isDrawing || !lastPoint) return;

  const nextPoint = getCanvasPoint(event);
  drawLine(lastPoint, nextPoint);
  lastPoint = nextPoint;
}

function stopDrawing() {
  isDrawing = false;
  lastPoint = null;
}

function chooseTool(tool) {
  activeTool = tool;

  toolButtons.forEach((button) => {
    const selected = button.dataset.tool === tool;
    button.classList.toggle('is-active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });

  canvas.style.cursor = tool === 'eraser' ? 'cell' : 'crosshair';
  setStatus(tool === 'eraser' ? 'Eraser selected.' : 'Pencil selected.');
}

function chooseColour(button) {
  currentColour = button.dataset.color;

  colourButtons.forEach((colourButton) => {
    colourButton.setAttribute(
      'aria-pressed',
      String(colourButton === button)
    );
  });

  currentColourName.textContent = button.getAttribute('aria-label');
  if (activeTool === 'eraser') chooseTool('pencil');
  setStatus(currentColourName.textContent + ' selected.');
}

function clearCanvas() {
  context.save();
  context.fillStyle = '#ffffff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.restore();
  setStatus('Canvas cleared.');
}

function saveImage() {
  const downloadLink = document.createElement('a');
  downloadLink.download = 'my-painting.png';
  downloadLink.href = canvas.toDataURL('image/png');
  downloadLink.click();
  setStatus('Your PNG is ready to save.');
}

toolButtons.forEach((button) => {
  button.addEventListener('click', () => chooseTool(button.dataset.tool));
});

colourButtons.forEach((button) => {
  button.addEventListener('click', () => chooseColour(button));
});

brushSizeInput.addEventListener('input', () => {
  brushSize = Number(brushSizeInput.value);
  sizeValue.value = String(brushSize);
  sizeValue.textContent = String(brushSize);
});

clearButton.addEventListener('click', clearCanvas);
saveButton.addEventListener('click', saveImage);

canvas.addEventListener('pointerdown', startDrawing);
canvas.addEventListener('pointermove', continueDrawing);
canvas.addEventListener('pointerup', stopDrawing);
canvas.addEventListener('pointercancel', stopDrawing);
canvas.addEventListener('lostpointercapture', stopDrawing);

clearCanvas();
