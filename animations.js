// Animation and intersection observer functionality
class AnimationManager {
  constructor() {
    this.init();
  }

  init() {
    this.setupScrollAnimations();
    this.setupConfetti();
  }

  setupScrollAnimations() {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -100px 0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    // Observe elements that should fade in
    document.querySelectorAll('.category-section, .template-card').forEach(el => {
      el.classList.add('fade-in');
      observer.observe(el);
    });
  }

  setupConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) {
      console.log('Confetti canvas not found, skipping confetti setup');
      return;
    }
    
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      console.log('Could not get canvas context, skipping confetti setup');
      return;
    }
    
    let particles = [];
    let animationId = null;

    // Resize canvas to window size
    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.vx = (Math.random() - 0.5) * 8;
        this.vy = Math.random() * -8 - 2;
        this.gravity = 0.3;
        this.life = 60;
        this.maxLife = 60;
        this.color = ['#E84C7F', '#FFB3C7', '#F1DDE4'][Math.floor(Math.random() * 3)];
        this.size = Math.random() * 4 + 2;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = (Math.random() - 0.5) * 10;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += this.gravity;
        this.life--;
        this.rotation += this.rotationSpeed;
      }

      draw() {
        const alpha = this.life / this.maxLife;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation * Math.PI / 180);
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
      }

      isDead() {
        return this.life <= 0;
      }
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles = particles.filter(particle => !particle.isDead());
      
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      if (particles.length > 0) {
        animationId = requestAnimationFrame(animate);
      } else {
        animationId = null;
      }
    }

    window.confetti = {
      burst(x = canvas.width / 2, y = canvas.height / 2) {
        for (let i = 0; i < 15; i++) {
          particles.push(new Particle(
            x + (Math.random() - 0.5) * 20,
            y + (Math.random() - 0.5) * 20
          ));
        }
        
        if (!animationId) {
          animate();
        }
      }
    };
  }
}

// Export for global access
window.animationManager = new AnimationManager();
export default window.animationManager;