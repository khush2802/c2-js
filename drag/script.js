const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const colorPicker = document.getElementById("colorPicker");
const opacitySlider = document.getElementById("opacitySlider");

let isRectangleMode = false;
let isDrawing = false;

let startX = 0;
let startY = 0;

let rectangles = [];
let currentRect = null;

// Generate random RGB color
function randomRGB() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

// Enable rectangle tool
window.addEventListener("keydown", (e) => {
  if (e.key === "r" || e.key === "R") {
    isRectangleMode = true;
  }
});

// Mouse down → start rectangle
canvas.addEventListener("mousedown", (e) => {
  if (!isRectangleMode) return;

  startX = e.offsetX;
  startY = e.offsetY;
  isDrawing = true;

  currentRect = {
    x: startX,
    y: startY,
    width: 0,
    height: 0,
    color: randomRGB(),
    opacity: parseFloat(opacitySlider.value),
  };
});

// Mouse move → update rectangle
canvas.addEventListener("mousemove", (e) => {
  if (!isDrawing || !currentRect) return;

  const currentX = e.offsetX;
  const currentY = e.offsetY;

  currentRect.x = Math.min(startX, currentX);
  currentRect.y = Math.min(startY, currentY);
  currentRect.width = Math.abs(currentX - startX);
  currentRect.height = Math.abs(currentY - startY);

  redrawCanvas();
});

// Mouse up → save rectangle
canvas.addEventListener("mouseup", () => {
  if (!isDrawing || !currentRect) return;

  rectangles.push(currentRect);
  currentRect = null;
  isDrawing = false;

  redrawCanvas();
});

// Redraw everything
function redrawCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  rectangles.forEach((rect) => drawRect(rect));

  if (currentRect) {
    drawRect(currentRect);
  }
}

// Draw rectangle
function drawRect(rect) {
  ctx.fillStyle = rect.color
    .replace("rgb", "rgba")
    .replace(")", `, ${rect.opacity})`);

  ctx.fillRect(rect.x, rect.y, rect.width, rect.height);

  ctx.strokeStyle = "white";
  ctx.lineWidth = 2;
  ctx.strokeRect(rect.x, rect.y, rect.width, rect.height);
}

// Change color of last rectangle
colorPicker.addEventListener("input", (e) => {
  if (rectangles.length === 0) return;

  rectangles[rectangles.length - 1].color = e.target.value;
  redrawCanvas();
});

// Change opacity of last rectangle
opacitySlider.addEventListener("input", (e) => {
  if (rectangles.length === 0) return;

  rectangles[rectangles.length - 1].opacity = parseFloat(e.target.value);
  redrawCanvas();
});

// Resize canvas
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  redrawCanvas();
});
