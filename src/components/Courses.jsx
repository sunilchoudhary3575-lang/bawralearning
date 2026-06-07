export default function Courses({ onViewCurriculum, onEnrollClick }) {
  const coursesData = [
    {
      id: 'graphic',
      title: "Graphic Designing Course",
      tag: "Design Studio",
      duration: "30 Days Intensive",
      software: ["Adobe Photoshop", "Adobe Illustrator"],
      keyModules: [
        "Social Media Design & Ads",
        "Poster & Banner Design",
        "Logo & Branding Design",
        "Advanced Photo Editing",
        "Flyer & Brochure Design"
      ],
      description: "Learn to design visuals that capture attention and build brand identity using industry-standard tools.",
      colorClass: "card-purple"
    },
    {
      id: 'video',
      title: "Video Editing Course",
      tag: "Post-Production",
      duration: "30 Days Intensive",
      software: ["Adobe Premiere Pro", "DaVinci Resolve", "Adobe After Effects"],
      keyModules: [
        "Reel & YouTube Editing",
        "Color Grading & Correcting",
        "Motion Graphics & Titles",
        "Visual Effects (VFX)",
        "Commercial & Corporate Editing"
      ],
      description: "Master the art of storytelling, transitions, audio sync, and motion graphics for high-impact content.",
      colorClass: "card-cyan"
    }
  ];

  return (
    <section id="courses" className="courses-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <h2>Our Professional <span className="text-gradient">Programs</span></h2>
          <p>Supercharge your creative career with our highly practical, software-focused training courses.</p>
        </div>

        <div className="courses-grid grid-2">
          {coursesData.map((course, index) => (
            <div key={course.id} className={`float-medium delay-${index * 2 + 1}`} style={{ height: '100%' }}>
              <div className={`course-card glass-panel ${course.colorClass}`} style={{ height: '100%' }}>
                <div className="course-header">
                  <span className="course-tag">{course.tag}</span>
                  <span className="course-duration">{course.duration}</span>
                </div>
              
              <h3>{course.title}</h3>
              <p className="course-description">{course.description}</p>

              <div className="course-divider"></div>

              {/* Software Taught */}
              <div className="software-section">
                <h4>Software Taught:</h4>
                <div className="software-badges">
                  {course.software.map((sw, idx) => (
                    <span key={idx} className="sw-badge">{sw}</span>
                  ))}
                </div>
              </div>

              {/* Key Modules */}
              <div className="modules-section">
                <h4>Key Modules Covered:</h4>
                <ul className="modules-list">
                  {course.keyModules.map((module, idx) => (
                    <li key={idx}>
                      <span className="bullet-icon">✦</span>
                      {module}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="course-actions">
                <button 
                  className="btn btn-secondary"
                  onClick={() => onViewCurriculum(course.id)}
                >
                  View Curriculum
                </button>
                <button 
                  className="btn btn-primary"
                  onClick={onEnrollClick}
                >
                  Enroll Now
                </button>
              </div>
            </div>
          </div>
          ))}
        </div>

      </div>
    </section>
  );
}
