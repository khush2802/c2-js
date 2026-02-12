const filterContainer = document.querySelector(".filters");
const imageCanvas = document.querySelector("#image-canvas");
const imgInput = document.querySelector("#image-input");  
const canvasCtx = imageCanvas.getContext("2d"); 
// const gradeCtx = canv
const resetBtn = document.querySelector("#reset-btn"); 
const downloadBtn = document.querySelector("#download-btn");
let image = null
let file = null;



let filters={
     
     brightness:{
          value: 100,
          min: 0,
          max: 200,
          unit: "%"
     },
     contrast:{
          value: 100,
          min: 0,
          max: 200,
          unit: "%"
     },
     saturation: {
          value: 100,
          min: 0,
          max: 200,
          unit: "%"
     },
     grayscale:{
          value: 0,
          min: 0,
          max: 100,
          unit: "%"
     },
     hueRotation:{
          value: 0,
          min: 0,
          max: 360,
          unit: "deg"
     },
     sepia:{
          value: 0,
          min: 0,
          max: 100,
          unit: "%"
     },
     invert:{
          value: 0,
          min: 0,
          max: 100,
          unit: "%"
     },
     blur: {
          value: 0,
          min: 0,
          max: 20,
          unit: "px"
     },
     opacity: {
          value: 100,
          min: 0,
          max: 100,
          unit: "%"
     }
}

const colorGrading = {
     shadows:{
          hue: 0,
          strength: 0
     },

     midtones:{
          hue: 0,
          strength: 0
     },
     highlights:{ 
         hue: 0,
          strength: 0 
     }
};

function createFilterEle(name, unit="%", value, min, max){

     const div = document.createElement("div");
     div.classList.add("filter");

     const input = document.createElement("input");
     input.type = "range";
     input.id = name;
     input.value = value;
     input.min = min;
     input.max = max;

     const p = document.createElement("p");
     p.innerText = name;

     div.appendChild(p);
     div.appendChild(input);

     input.addEventListener("input",(e)=>{
          filters[name].value = input.value;
          applyFilters();
     })

     return div;
}




function createFilters(){
Object.keys(filters).forEach(filter=>{
     // console.log(filter);
     // console.log(filter,filters[filter]);

     const filterEle = createFilterEle(filter,
           filters[filter].unit,
            filters[filter].value,
             filters[filter].min,
              filters[filter].max);

     filterContainer.appendChild(filterEle);

})
}

createFilters();    
//Object.keys(filters) this part will return an array of all the keys in the filters object,
//  which are the names of the filters (e.g., "exposure", "brightness", etc.).
//  We can then use forEach to iterate over this array and create the filter elements for each filter.
//and then we can call the createFilterEle function for each filter,
//  passing in the appropriate parameters (name, unit, value, min, max) from the filters object.
//obj[key] will give value


imgInput.addEventListener("change", (e)=>{
     file = e.target.files[0];
     
     const imgPlaceholder = document.querySelector(".placeholder");
     imgPlaceholder.style.display = "none";
     imageCanvas.style.display = "block";

     const img = new Image();
     img.src = URL.createObjectURL(file);

     img.onload = ()=>{
          image = img;
          imageCanvas.width = img.width;
          imageCanvas.height = img.height;
          canvasCtx.drawImage(img, 0, 0);
          
     }

})

function applyFilters(){
     canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
     canvasCtx.filter =
      `brightness(${filters.brightness.value}${filters.brightness.unit}) 
         contrast(${filters.contrast.value}${filters.contrast.unit}) 
         saturate(${filters.saturation.value}${filters.saturation.unit}) 
         grayscale(${filters.grayscale.value}${filters.grayscale.unit}) 
         hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit})
          sepia(${filters.sepia.value}${filters.sepia.unit}) 
          invert(${filters.invert.value}${filters.invert.unit}) 
          blur(${filters.blur.value}${filters.blur.unit}) 
          opacity(${filters.opacity.value}${filters.opacity.unit})`.trim();
     canvasCtx.drawImage(image, 0, 0);
 }

 resetBtn.addEventListener("click",()=>{
     filters={
     
     brightness:{
          value: 100,
          min: 0,
          max: 200,
          unit: "%"
     },
     contrast:{
          value: 100,
          min: 0,
          max: 200,
          unit: "%"
     },
     saturation: {
          value: 100,
          min: 0,
          max: 200,
          unit: "%"
     },
     grayscale:{
          value: 0,
          min: 0,
          max: 100,
          unit: "%"
     },
     hueRotation:{
          value: 0,
          min: 0,
          max: 360,
          unit: "deg"
     },
     sepia:{
          value: 0,
          min: 0,
          max: 100,
          unit: "%"
     },
     invert:{
          value: 0,
          min: 0,
          max: 100,
          unit: "%"
     },
     blur: {
          value: 0,
          min: 0,
          max: 20,
          unit: "px"
     },
     opacity: {
          value: 100,
          min: 0,
          max: 100,
          unit: "%"
     }
}
     applyFilters();


     filterContainer.innerHTML = "";
     createFilters();
 })

 downloadBtn.addEventListener("click",()=>{
      const link = document.createElement("a");
      link.download = "edited-image.png";
      link.href = imageCanvas.toDataURL();
      link.click();
 })



function drawColorWheel(canvas) {
  const ctx = canvas.getContext("2d");

  const size = canvas.clientWidth;
  const dpr = window.devicePixelRatio || 1;

  canvas.width = size * dpr;
  canvas.height = size * dpr;

  ctx.scale(dpr, dpr);

  const r = size / 2;

  for (let angle = 0; angle < 360; angle++) {
    const rad = angle * Math.PI / 180;
    ctx.beginPath();
    ctx.moveTo(r, r);
    ctx.arc(r, r, r, rad, rad + Math.PI / 180);
    ctx.closePath();
    ctx.fillStyle = `hsl(${angle}, 100%, 50%)`;
    ctx.fill();
  }

  const fade = ctx.createRadialGradient(r, r, 0, r, r, r);
  fade.addColorStop(0, "white");
  fade.addColorStop(1, "transparent");

  ctx.fillStyle = fade;
  ctx.beginPath();
  ctx.arc(r, r, r, 0, Math.PI * 2);
  ctx.fill();
}

document.querySelectorAll(".wheel").forEach(wheel => {
  const canvas = wheel.querySelector("canvas");
  const dot = wheel.querySelector(".dot");
  const range = wheel.dataset.range;

  drawColorWheel(canvas);

  canvas.addEventListener("mousedown", e => {
    const rect = canvas.getBoundingClientRect();
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    const x = e.clientX - rect.left - cx;
    const y = e.clientY - rect.top - cy;

    const angle = Math.atan2(y, x) * 180 / Math.PI + 180;
    const dist = Math.min(Math.sqrt(x * x + y * y), cx);

    colorGrading[range].hue = angle;
    colorGrading[range].strength = dist / cx;

    dot.style.left = `${x + cx}px`;
    dot.style.top = `${y + cy}px`;

    applyColorGrading();
  });
});


function luminance(r, g, b) {
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function applyColorGrading() {
  if (!image) return;


  applyFilters();

  const imgData = canvasCtx.getImageData(
    0,
    0,
    imageCanvas.width,
    imageCanvas.height
  );

  const data = imgData.data;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    const lum = luminance(r, g, b) / 255;

    let grade;
    if (lum < 0.33) grade = colorGrading.shadows;
    else if (lum < 0.66) grade = colorGrading.midtones;
    else grade = colorGrading.highlights;

    if (grade.strength > 0) {
      const rad = grade.hue * Math.PI / 180;
      const power = 35 * grade.strength;

      data[i]     = Math.min(255, r + Math.cos(rad) * power);
      data[i + 1] = Math.min(255, g + Math.sin(rad) * power);
    }
  }

  canvasCtx.putImageData(imgData, 0, 0);
}


colorGrading.shadows.strength = 0;
colorGrading.midtones.strength = 0;
colorGrading.highlights.strength = 0;

document.querySelectorAll(".wheel .dot").forEach(dot => {
  dot.style.top = "50%";
  dot.style.left = "50%";
});
