const enterButton = document.getElementById("enterButton");

enterButton.addEventListener("click", () => {
  window.location.href = "memories.html";
});
// Generador dinámico de estrellas cósmicas
const starsSpace = document.getElementById('starsSpace');
const totalStars = 60;

for (let i = 0; i < totalStars; i++) {
  const star = document.createElement('div');
  star.classList.add('cosmic-star');
  
  // Posición aleatoria en la pantalla
  star.style.top = Math.random() * 100 + 'vh';
  star.style.left = Math.random() * 100 + 'vw';
  
  // Tamaños variados para dar profundidad
  const size = Math.random() * 2.5 + 1;
  star.style.width = size + 'px';
  star.style.height = size + 'px';
  
  // Retraso aleatorio en la animación de brillo
  star.style.animationDelay = Math.random() * 3 + 's';
  
  starsSpace.appendChild(star);
}

// Añadir más estrellas fugaces con más variedad de tiempo
const totalShootingStars = 8; // <--- Subimos la cantidad de 3 a 8
for (let i = 0; i < totalShootingStars; i++) {
  const shootingStar = document.createElement('div');
  shootingStar.classList.add('shooting-star');
  
  // Aparecen dispersas por toda la pantalla
  shootingStar.style.top = Math.random() * 50 + 'vh';
  shootingStar.style.left = Math.random() * 80 + 'vw';
  
  // Tiempos de retraso y velocidades distintas para que sea natural
  shootingStar.style.animationDelay = (Math.random() * 12 + 1) + 's';
  shootingStar.style.animationDuration = (Math.random() * 3 + 4) + 's'; // Variará entre 4 y 7 segundos
  
  starsSpace.appendChild(shootingStar);
}