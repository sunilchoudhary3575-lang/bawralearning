import { useEffect, useRef } from 'react';
import heroImg from '../assets/hero_creative.png';

export default function Hero({ onEnrollClick }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    // Adjust sizes dynamically
    const resizeCanvas = () => {
      canvas.width = canvas.parentElement.offsetWidth || window.innerWidth;
      canvas.height = canvas.parentElement.offsetHeight || 600;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particles Setup
    const particles = [];
    const particleCount = 75;
    const connectionDistance = 135;
    const colors = [
      'rgba(124, 58, 237, 0.75)', // Violet
      'rgba(8, 145, 178, 0.75)',  // Cyan
      'rgba(59, 130, 246, 0.65)'   // Blue
    ];

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.8;
        this.vy = (Math.random() - 0.5) * 0.8;
        this.radius = Math.random() * 2.5 + 1.8;
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Wall collisions
        if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
        if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
    }

    // Populate particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Mouse interactive coordinates
    const mouse = { x: null, y: null };
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    // Listen on parent element to cover padding
    const heroSection = canvas.closest('.hero-section');
    if (heroSection) {
      heroSection.addEventListener('mousemove', handleMouseMove);
      heroSection.addEventListener('mouseleave', handleMouseLeave);
    }

    // Render loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update & Draw nodes
      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      // Render vector lines connection
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);

          if (dist < connectionDistance) {
            const alpha = (1 - dist / connectionDistance) * 0.32;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(100, 116, 139, ${alpha})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }

        // Connect nodes to mouse pointer
        if (mouse.x !== null && mouse.y !== null) {
          const mDist = Math.hypot(p1.x - mouse.x, p1.y - mouse.y);
          if (mDist < 165) {
            const mAlpha = (1 - mDist / 165) * 0.52;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(124, 58, 237, ${mAlpha})`;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (heroSection) {
        heroSection.removeEventListener('mousemove', handleMouseMove);
        heroSection.removeEventListener('mouseleave', handleMouseLeave);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="hero" className="hero-section">
      <div className="hero-background-glow"></div>
      
      {/* Interactive Vector Canvas background */}
      <canvas ref={canvasRef} className="hero-canvas" />

      <div className="container hero-container-grid">
        <div className="hero-content">
          <div className="badge">
            <span className="badge-glow"></span>
            Jodhpur & Jaipur, Rajasthan · Offline · Practical · Career-Ready
          </div>
          <h1>
            <span className="text-brand-blue">RAJASTHAN'S</span> <span className="text-gradient">#1 Creator School</span>
          </h1>
          <p className="hero-tagline">
            Learn. Earn. Grow. <span className="highlight-color">Create Skills</span>. Build Career, Start Earning.
          </p>
          
          <div className="hero-ctas">
            <button 
              className="btn btn-primary" 
              onClick={() => handleScrollTo('courses')}
            >
              Explore Courses
            </button>
            <button 
              className="btn btn-secondary" 
              onClick={() => handleScrollTo('campus')}
            >
              Book a Campus Tour
            </button>
          </div>

          <div className="float-medium delay-1">
            <div className="overview-card glass-panel">
              <div className="overview-badge">Overview</div>
              <h3>30 Days Professional Program</h3>
              <p>
                Jumpstart your career in the creative industry. Our hyper-focused 30 Days Professional Training programs are designed from **Basic to Advanced levels** to transform students, freelancers, and creators into job-ready professionals.
              </p>
            </div>
          </div>
        </div>

        <div className="hero-image-wrapper float-slow">
          <div className="image-border-glow">
            <img src={heroImg} alt="Bawra Skill House Creative Workspace" className="hero-image" />
          </div>
          <div className="hero-floating-badge float-1">
            <div className="badge-icon">🎨</div>
            <div>
              <h4>Photoshop & Illustrator</h4>
              <p>Creative Arts</p>
            </div>
          </div>
          <div className="hero-floating-badge float-2">
            <div className="badge-icon">🎬</div>
            <div>
              <h4>Premiere & DaVinci</h4>
              <p>Pro Video Editing</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
