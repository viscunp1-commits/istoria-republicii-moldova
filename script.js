let canvas = document.getElementById('pinkboard');
let ctx = canvas.getContext('2d');
let width = window.innerWidth;
let height = window.innerHeight;
canvas.width = width;
canvas.height = height;

let hearts = [];
let maxHearts = 800;
let time = 0;

function heartFunction(t) {
  let x = 16 * Math.pow(Math.sin(t), 3);
  let y = 13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t);
  return { x, y };
}

// Inițializează particulele
for (let i = 0; i < maxHearts; i++) {
  let t = Math.random() * 2 * Math.PI;
  let pos = heartFunction(t);
  hearts.push({
    t: t,
    size: Math.random() * 1.5 + 0.5,
    speed: Math.random() * 0.3 + 0.1,
    alpha: Math.random() * 0.5 + 0.5,
    offset: Math.random() * 100
  });
}

function animate() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.2)"; // efect de "urmă" pentru fluiditate
  ctx.fillRect(0, 0, width, height);

  time += 0.02;
  let scale = 15 + Math.sin(time) * 1.5;

  for (let i = 0; i < hearts.length; i++) {
    let h = hearts[i];
    let pos = heartFunction(h.t);

    // mișcare verticală pentru efect fluid
    let yOffset = Math.sin(time + h.offset) * 5;

    // desen particulă stânga
    let x1 = width/2 + pos.x * scale;
    let y1 = height/2 - pos.y * scale + yOffset;

    // desen particulă dreapta (simetrică față de centrul inimii)
    let x2 = width/2 - pos.x * scale;
    let y2 = y1;

    ctx.beginPath();
    ctx.arc(x1, y1, h.size, 0, 2 * Math.PI);
    ctx.fillStyle = `rgba(255, 0, 0, ${h.alpha})`;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(x2, y2, h.size, 0, 2 * Math.PI);
    ctx.fill();
  }

  requestAnimationFrame(animate);
}

animate();