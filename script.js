const box = document.getElementById("box");
let position = 0;
let direction = 1;

function animateBox() {
  position += direction;

  if (position >= 550 || position <= 0) {
    direction *= -1;
  }

  box.style.left = position + "px";

  requestAnimationFrame(animateBox);
}

// Start animation automatically
animateBox();
