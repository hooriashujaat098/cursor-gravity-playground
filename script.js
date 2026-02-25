const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const toggleBtn = document.getElementById("toggle");


// Canvas and Context
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;


// Mouse Tracking
let mouse = {
  x: canvas.width / 2,
  y: canvas.height / 2
};


// Gravity and Repel Mode Toggle
let mode = "gravity";

toggleBtn.addEventListener("click", () => {
  mode = mode === "gravity" ? "repel" : "gravity";
  toggleBtn.textContent = `Mode: ${mode}`;
});

window.addEventListener("mousemove", (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

// Particle Class Creation

class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = 3;
    this.baseX = x;
    this.baseY = y;
  }

  draw() {
    ctx.fillStyle = "white";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }


//   Particle Moving
  update() {
    let dx = mouse.x - this.x;
    let dy = mouse.y - this.y;
    let distance = Math.sqrt(dx * dx + dy * dy);

    let force = 100 / distance;

    if (distance < 150) {
      if (mode === "gravity") {
        this.x += dx * force * 0.02;
        this.y += dy * force * 0.02;
      } else {
        this.x -= dx * force * 0.02;
        this.y -= dy * force * 0.02;
      }
    } else {
      this.x += (this.baseX - this.x) * 0.02;
      this.y += (this.baseY - this.y) * 0.02;
    }

    this.draw();
  }
}


// Multiple Particles Creation
let particles = [];

function init() {
  particles = [];
  for (let i = 0; i < 400; i++) {
    let x = Math.random() * canvas.width;
    let y = Math.random() * canvas.height;
    particles.push(new Particle(x, y));
  }
}


// Animation 
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < particles.length; i++) {
    particles[i].update();
  }
  requestAnimationFrame(animate);
}

init();
animate();