export default function Methodology() {
  const highlights = [
    { title: "Real Project Work", icon: "📁", desc: "Gain real-world experience by working on active client briefs and campaigns." },
    { title: "Internship Opportunity", icon: "🤝", desc: "Top-performing students get direct internship placements at Bawra Digital." },
    { title: "Portfolio Development", icon: "💼", desc: "Build a polished, professional Behance/YouTube portfolio to show clients." },
    { title: "Freelancing Guidance", icon: "🌍", desc: "Learn how to land international clients on Upwork, Fiverr, and LinkedIn." },
    { title: "Job Assistance Support", icon: "🚀", desc: "Resume building, interview preparation, and placement coordination." },
    { title: "Certificate of Completion", icon: "📜", desc: "Receive an industry-recognized certification upon finishing the course." }
  ];

  const careers = [
    { role: "Graphic Designer", market: "Agencies, Brands, Startups" },
    { role: "Video Editor", market: "YouTube Creators, Media Houses" },
    { role: "Motion Graphics Artist", market: "Ad Studios, Tech Brands" },
    { role: "Freelance Creator", market: "Global Freelance Marketplaces" }
  ];

  const timelineWeeks = [
    { week: "Week 1", title: "Core Fundamentals & Software Basics", desc: "Get comfortable with interface shortcuts, tools layout, and fundamental principles." },
    { week: "Week 2", title: "Intermediate Techniques & Workflows", desc: "Deep dive into layouts, timeline sequences, audio matching, and effects design." },
    { week: "Week 3", title: "Real Project Work & Client Briefings", desc: "Apply skills on real-world briefs. Edit actual commercial videos or design branding packages." },
    { week: "Week 4", title: "Portfolio Building & Freelancing Launch", desc: "Assemble your best work, create professional profiles, and learn how to quote pricing to clients." }
  ];

  return (
    <section id="methodology" className="methodology-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <h2>Training & <span className="text-gradient">Methodology</span></h2>
          <p>We believe in high-impact practical training. Here is how we transform your career in just 30 days.</p>
        </div>

        {/* 30-Day Timeline */}
        <div className="timeline-container glass-panel">
          <div className="timeline-header">
            <h3>The 30-Day Training Journey</h3>
            <span className="badge">Basic to Advanced</span>
          </div>
          
          <div className="timeline-flow">
            {timelineWeeks.map((tw, idx) => (
              <div key={idx} className={`timeline-step float-fast delay-${idx + 1}`}>
                <div className="timeline-week-num text-gradient">{tw.week}</div>
                <div className="timeline-step-content">
                  <h4>{tw.title}</h4>
                  <p>{tw.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Highlights Grid */}
        <div className="highlights-section">
          <h3>Course Highlights</h3>
          <div className="highlights-grid grid-3">
            {highlights.map((hl, idx) => (
              <div key={idx} className={`float-medium delay-${(idx % 3) + 1}`} style={{ height: '100%' }}>
                <div className="highlight-card glass-panel" style={{ height: '100%' }}>
                  <div className="highlight-icon">{hl.icon}</div>
                  <h4>{hl.title}</h4>
                  <p>{hl.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Career Opportunities */}
        <div className="careers-section glass-panel">
          <div className="careers-content">
            <h3>Career Opportunities</h3>
            <p>Our courses open doors to high-paying creative careers in the digital landscape. Typical roles include:</p>
            
            <div className="careers-grid">
              {careers.map((career, idx) => (
                <div key={idx} className={`float-fast delay-${(idx % 4) + 1}`} style={{ height: '100%' }}>
                  <div className="career-badge-card" style={{ height: '100%' }}>
                    <span className="career-role">{career.role}</span>
                    <span className="career-market">{career.market}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
