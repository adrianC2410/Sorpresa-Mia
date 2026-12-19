const screens = [...document.querySelectorAll(".screen")];

function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle("active", screen.id === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => showScreen(button.dataset.next));
});

const giftButton = document.getElementById("openGift");
const giftHint = document.getElementById("giftHint");
giftButton.addEventListener("click", () => {
  giftButton.querySelector(".gift-emoji").textContent = "🎉";
  giftHint.textContent = "¡Sorpresa! Hay un mensaje hecho con mucho cariño para ti. 💚";
  burstConfetti();
  window.setTimeout(() => showScreen("message"), 950);
});

function burstConfetti() {
  const symbols = ["💚", "✨", "⭐", "🌸", "💛"];
  for (let i = 0; i < 24; i++) {
    const piece = document.createElement("span");
    piece.textContent = symbols[i % symbols.length];
    piece.style.cssText = `
      position:fixed;left:${Math.random() * 100}vw;top:-30px;
      z-index:20;font-size:${18 + Math.random() * 18}px;
      pointer-events:none;transition:transform 1.5s ease,opacity 1.5s ease;
    `;
    document.body.appendChild(piece);
    requestAnimationFrame(() => {
      piece.style.transform = `translateY(${70 + Math.random() * 75}vh) rotate(${Math.random() * 500}deg)`;
      piece.style.opacity = "0";
    });
    window.setTimeout(() => piece.remove(), 1600);
  }
}
