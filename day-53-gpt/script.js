const spotlight = document.getElementById("spotlight");
const spotText = document.getElementById("spotText");

let mouseX = 0, mouseY = 0;

// Move spotlight
document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX - 100;
    mouseY = e.clientY - 100;
    spotlight.style.left = mouseX + "px";
    spotlight.style.top = mouseY + "px";
});

// Generate random matrix-like text
function randomGrid(length = 80) {
    const chars = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let t = "";
    for (let i = 0; i < length; i++) {
        if (i % 20 === 0) t += "\n";
        t += chars[Math.floor(Math.random() * chars.length)];
    }
    return t;
}

// Update spotlight text continuously
setInterval(() => {
    spotText.textContent = randomGrid(120);
}, 80);
