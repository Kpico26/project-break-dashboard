const background = [
  "./assets/img/img1.jpg",
  "./assets/img/img2.jpg",
  "./assets/img/img3.jpg",
  "./assets/img/img4.jpg",
  "./assets/img/img5.jpg",
  "./assets/img/img7.jpg",
  "./assets/img/img8.jpg",
  "./assets/img/img9.jpg",
  "./assets/img/img10.jpg",
  "./assets/img/img11.jpg",
];

function setrandomBackground() {
  const randomIndex = Math.floor(Math.random() * background.length);
  const randomBackground = background[randomIndex];
  document.body.style.backgroundImage = `url(${randomBackground})`;
  console.log(`[background] Background set: ${randomBackground}`);
}

setrandomBackground();

setInterval(setrandomBackground, 15000);
console.log("[background] Rotation initialized; changing every 15 seconds.");
