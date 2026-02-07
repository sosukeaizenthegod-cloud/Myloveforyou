let step = 1;

function nextStep() {
  document.getElementById(`step${step}`).classList.add("hidden");
  step++;
  document.getElementById(`step${step}`).classList.remove("hidden");
}

/* Rose Rain Generator */
function createRose() {
  const rose = document.createElement("div");
  rose.className = "rose";
  rose.innerText = "🌹";
  rose.style.left = Math.random() * 100 + "vw";
  rose.style.animationDuration = Math.random() * 3 + 4 + "s";
  document.body.appendChild(rose);

  setTimeout(() => rose.remove(), 7000);
}

setInterval(createRose, 350);