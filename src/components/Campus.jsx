import campusImg from '../assets/campus.png';

export default function Campus({ onViewImage }) {
  const facilities = [
    { title: "High-End Systems", desc: "Equipped with Ryzen 7 / Core i7 processors and NVIDIA dedicated graphics cards." },
    { title: "Dual Monitor Workspace", desc: "Experience professional post-production workflows with dual screen layouts." },
    { title: "Creative Workspace", desc: "Collaborative, open environment that stimulates creativity and idea sharing." },
    { title: "Software Library", desc: "Full access to licensed Adobe Creative Cloud, DaVinci Resolve, and plugin packs." }
  ];

  // We reuse campusImg and some structured visuals for the gallery items
  const galleryItems = [
    { id: 1, title: "State-of-the-art Computer Lab", category: "Training Lab", img: campusImg },
    { id: 2, title: "Creative Editing Workstations", category: "Editing Bay", img: campusImg },
    { id: 3, title: "Student Collaboration Lounge", category: "Discussion Area", img: campusImg },
    { id: 4, title: "Portfolio Presentation Room", category: "Review Room", img: campusImg }
  ];

  return (
    <section id="campus" className="campus-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <h2>Explore The <span className="text-gradient">Campus</span></h2>
          <p>Learn in a highly professional, well-equipped studio environment located in Jodhpur, Rajasthan.</p>
        </div>

        {/* Facilities Grid */}
        <div className="campus-details-grid grid-2">
          
          <div className="float-medium delay-1" style={{ height: '100%' }}>
            <div className="location-card glass-panel" style={{ height: '100%' }}>
              <div className="location-pin">📍</div>
              <h3>Jodhpur, Rajasthan</h3>
              <p className="location-desc">
                Our modern campus is situated in Jodhpur, Rajasthan. It is designed to emulate standard production house workspaces, preparing students for actual agency jobs.
              </p>
              <div className="address-box">
                <strong>Bawra Skill House</strong>
                <br /> Jodhpur, Rajasthan, India
              </div>
              
              <div className="map-placeholder">
                <span className="map-dot"></span>
                <span className="map-radar"></span>
                Jodhpur Creative Campus
              </div>
            </div>
          </div>

          <div className="float-medium delay-3" style={{ height: '100%' }}>
            <div className="facilities-container glass-panel" style={{ height: '100%' }}>
              <h3>Campus Facilities</h3>
              <div className="facilities-grid">
                {facilities.map((fac, idx) => (
                  <div key={idx} className="facility-item">
                    <div className="facility-dot"></div>
                    <div>
                      <h4>{fac.title}</h4>
                      <p>{fac.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Gallery */}
        <div className="gallery-section">
          <h3>Campus & Classroom Gallery</h3>
          <p className="gallery-sub">Click on any image to view it fullscreen</p>
          
          <div className="gallery-grid grid-4">
            {galleryItems.map((item) => (
              <div 
                key={item.id} 
                className={`float-fast delay-${item.id}`}
                style={{ height: '100%' }}
              >
                <div 
                  className="gallery-card glass-panel"
                  onClick={() => onViewImage(item.img, item.title)}
                  style={{ height: '100%' }}
                >
                  <div className="gallery-img-wrapper">
                    <img src={item.img} alt={item.title} className="gallery-img" />
                    <div className="gallery-overlay">
                      <span className="zoom-icon">🔍</span>
                    </div>
                  </div>
                  <div className="gallery-info">
                    <span className="gallery-category">{item.category}</span>
                    <h4>{item.title}</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
