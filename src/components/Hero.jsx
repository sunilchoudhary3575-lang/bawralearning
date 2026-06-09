import heroImg from '../assets/hero_creative.png';

export default function Hero({ onEnrollClick }) {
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
