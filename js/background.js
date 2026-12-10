const background = [
  "./assets/img1.jpg",
  "./assets/img2.jpg",
  "./assets/img3.jpg",
  "./assets/img4.jpg",
  "./assets/img5.jpg",
  "./assets/img7.jpg",
  "./assets/img8.jpg",
  "./assets/img9.jpg",
  "./assets/img10.jpg",
  "./assets/img11.jpg",
];

function setrandomBackground() {
  const randomIndex = Math.floor(Math.random() * background.length);
  const randomBackground = background[randomIndex];
  document.body.style.backgroundImage = `url(${randomBackground})`;
}

setrandomBackground();

setInterval(setrandomBackground, 15000);
