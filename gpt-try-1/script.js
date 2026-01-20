const startBtn = document.getElementById("startBtn");
const startPanel = document.getElementById("startPanel");
const desktop = document.querySelector(".desktop");
const contextMenu = document.getElementById("contextMenu");

/* Start menu */
startBtn.onclick = () => {
  startPanel.classList.toggle("show");
};

/* Right click */
desktop.addEventListener("contextmenu", (e) => {
  e.preventDefault();
  contextMenu.style.display = "block";
  contextMenu.style.left = e.pageX + "px";
  contextMenu.style.top = e.pageY + "px";
});

/* Close menus */
document.addEventListener("click", () => {
  contextMenu.style.display = "none";
});
