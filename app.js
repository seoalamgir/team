const celebrateButton = document.getElementById("celebrateBtn");
const confettiLayer = document.getElementById("confettiLayer");

celebrateButton.addEventListener("click", () => {
  celebrateButton.textContent = "Happy New Year, Team! 🎊";
  launchConfetti();
});

function launchConfetti() {
  const symbols = ["✨", "🎉", "🎊", "⭐", "💛"];

  for (let i = 0; i < 55; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.fontSize = (14 + Math.random() * 18) + "px";
    piece.style.animationDelay = (Math.random() * 1.2) + "s";
    confettiLayer.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove(), { once: true });
  }
}
