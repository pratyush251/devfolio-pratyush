export function initCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  let width, height;
  let particles = [];
  
  // Mouse position
  let mouse = {
    x: null,
    y: null,
    radius: 150
  };

  window.addEventListener('mousemove', (event) => {
    mouse.x = event.x;
    mouse.y = event.y;
  });

  window.addEventListener('resize', () => {
    resize();
  });

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = document.querySelector('.hero').offsetHeight || window.innerHeight;
    init();
  }

  class Particle {
    constructor(x, y, directionX, directionY, size, color) {
      this.x = x;
      this.y = y;
      this.directionX = directionX;
      this.directionY = directionY;
      this.size = size;
      this.color = color;
      this.baseX = this.x;
      this.baseY = this.y;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
      ctx.fillStyle = document.documentElement.getAttribute('data-theme') === 'dark' ? '#60a5fa' : '#64748b';
      ctx.fill();
    }

    update() {
      // Bounce off edges
      if (this.x > width || this.x < 0) this.directionX = -this.directionX;
      if (this.y > height || this.y < 0) this.directionY = -this.directionY;

      // Mouse interactivity (repel)
      let dx = mouse.x - this.x;
      let dy = mouse.y - this.y;
      let distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance < mouse.radius) {
        // Push particle away
        const forceDirectionX = dx / distance;
        const forceDirectionY = dy / distance;
        const force = (mouse.radius - distance) / mouse.radius;
        const speed = force * 3;
        
        this.x -= forceDirectionX * speed;
        this.y -= forceDirectionY * speed;
      } else {
        // Slow return to normal drift
        if (this.x !== this.baseX) {
          let dx = this.x - this.baseX;
          this.x -= dx / 50;
        }
        if (this.y !== this.baseY) {
          let dy = this.y - this.baseY;
          this.y -= dy / 50;
        }
      }

      // Normal drift
      this.x += this.directionX;
      this.y += this.directionY;
      this.baseX += this.directionX;
      this.baseY += this.directionY;

      this.draw();
    }
  }

  function init() {
    particles = [];
    let numberOfParticles = (width * height) / 10000;
    // Limit for performance
    if (numberOfParticles > 100) numberOfParticles = 100;
    
    for (let i = 0; i < numberOfParticles; i++) {
      let size = (Math.random() * 2) + 1;
      let x = (Math.random() * ((width - size * 2) - (size * 2)) + size * 2);
      let y = (Math.random() * ((height - size * 2) - (size * 2)) + size * 2);
      let directionX = (Math.random() * 0.4) - 0.2;
      let directionY = (Math.random() * 0.4) - 0.2;
      let color = '#06b6d4';

      particles.push(new Particle(x, y, directionX, directionY, size, color));
    }
  }

  function connect() {
    let opacityValue = 1;
    for (let a = 0; a < particles.length; a++) {
      for (let b = a; b < particles.length; b++) {
        let distance = ((particles[a].x - particles[b].x) * (particles[a].x - particles[b].x)) 
                     + ((particles[a].y - particles[b].y) * (particles[a].y - particles[b].y));
        if (distance < (width/7) * (height/7)) {
          opacityValue = 1 - (distance / 20000);
          ctx.strokeStyle = document.documentElement.getAttribute('data-theme') === 'dark'
            ? `rgba(96, 165, 250, ${opacityValue * 0.18})`
            : `rgba(100, 116, 139, ${opacityValue * 0.16})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    requestAnimationFrame(animate);
    ctx.clearRect(0, 0, width, height);
    
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
    }
    connect();
  }

  resize();
  animate();
}
