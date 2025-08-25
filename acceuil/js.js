// Petite animation de rotation au clic sur la mascotte
document.addEventListener("DOMContentLoaded", () => {
  const mascotte = document.querySelector(".mascotte");

  mascotte.addEventListener("click", () => {
    mascotte.style.transition = "transform 0.5s ease";
    mascotte.style.transform = "rotate(360deg)";

    setTimeout(() => {
      mascotte.style.transform = "rotate(0deg)";
    }, 500);
  });
});
