const secret = document.getElementById("secretText991");
secret.style.visibility = "visible";
secret.textContent = "You found me using the DOM!";

const patch = document.querySelector(".colorPatch-z9");
const button = document.getElementById("weirdButtonX");

let clickCount = 0;

button.addEventListener("click", () => {
  clickCount++;
  patch.style.background = "lightgreen";
  button.textContent = clickCount;
});

const box = document.getElementById("box7");
let isLarge = false;

box.addEventListener("mouseenter", () => {
  box.style.borderRadius = "50%";
});

box.addEventListener("mouseleave", () => {
  box.style.borderRadius = "0";
});

box.addEventListener("dblclick", () => {
  if (isLarge) {
    box.style.width = "100px";
    box.style.height = "100px";
  } else {
    box.style.width = "200px";
    box.style.height = "200px";
  }
  isLarge = !isLarge;
});

const input = document.getElementById("decoderInput");
const output = document.getElementById("decodedOutput");

input.addEventListener("input", () => {
  const value = input.value.toLowerCase();
  if (value.includes("x")) {
    output.textContent = "Forbidden letter detected.";
  } else {
    output.textContent = value;
  }
});

const list = document.getElementById("mysteryList");
const items = list.querySelectorAll("li");

items.forEach((li) => {
  li.addEventListener("click", () => {
    li.className = "highlight1";
    let counter = 0;
    items.forEach(other => {
      if (other !== li) {
        if (counter % 2 === 0) {
          other.className = "highlight-l";
        } else {
          other.className = "highlightI";
        }
        counter++;
      }
    });
  });
});

const title = document.getElementById("glitchTitle");

setTimeout(() => {
  title.textContent = "DOM Restored!";
  title.style.color = "purple";
  title.style.fontSize = "40px";
}, 3000);
