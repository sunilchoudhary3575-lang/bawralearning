import founderImg from '../assets/founder.png';

export default function About() {
  const milestones = [
    { number: "500+", label: "Professionals Trained" },
    { number: "95%", label: "Practical Training Ratio" },
    { number: "100+", label: "Hiring Partners Network" },
    { number: "Awarded", label: "Best Creative Academy in Jodhpur" }
  ];

  return (
    <section id="about" className="about-section">
      <div className="container">

        {/* Section Header */}
        <div className="section-header">
          <h2>About <span className="text-gradient">Bawra Skill House</span></h2>
          <p>We are a premium creative academy bridging the gap between academic education and industry demand.</p>
        </div>

        {/* Vision Section */}
        <div className="float-medium">
          <div className="vision-container glass-panel">
            <div className="vision-icon">👁️‍🗨️</div>
            <div className="vision-text">
              <h3>The Bawra Vision</h3>
              <p>
                Our mission is to turn students, unemployed youth, and freelancers into highly-skilled, earning professionals.
                We do not believe in old-school theoretical learning. We believe in providing raw, practical skills that get you jobs,
                clients, and financial independence. In just 30 days, we build careers.
              </p>
            </div>
          </div>
        </div>

        {/* Founder Section */}
        <div className="founder-grid grid-2">
          <div className="founder-image-container">
            <div className="founder-frame float-slow">
              <img src={founderImg} alt="Founder of Bawra Skill House" className="founder-image" />
            </div>
          </div>

          <div className="founder-info glass-panel">
            <div className="quote-icon">“</div>
            <h3>Meet the Founder</h3>
            <p className="founder-bio">
              With over a decade of hands-on experience in the digital production, design, and video editing space, I founded Bawra Skill House to solve one critical problem: traditional degrees do not teach job-ready skills.
            </p>
            <p className="founder-message">
              "We designed Bawra Skill House with a singular focus—impactful, micro-focused training. Our curriculum is stripped of fluff and packed with real-world projects so that by the end of 30 days, you are fully prepared to take on freelance contracts or enter the corporate workforce."
            </p>
            <div className="founder-signature">
              <h4>RAWAL SINGH</h4>
              <p>Founder & Creative Director</p>
            </div>
          </div>
        </div>

        {/* Awards & Recognition Section */}
        <div className="milestones-section">
          <h3>Milestones & Recognition</h3>
          <div className="milestones-grid grid-4">
            {milestones.map((m, index) => (
              <div key={index} className={`float-medium delay-${(index % 4) + 1}`} style={{ height: '100%' }}>
                <div className="milestone-card glass-panel" style={{ height: '100%' }}>
                  <div className="milestone-number text-gradient-cyan">{m.number}</div>
                  <div className="milestone-label">{m.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
