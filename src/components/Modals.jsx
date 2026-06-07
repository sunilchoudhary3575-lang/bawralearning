export default function Modals({ activeModal, modalData, onClose }) {
  if (!activeModal) return null;

  const handleBackdropClick = (e) => {
    if (e.target.className === 'modal-backdrop') {
      onClose();
    }
  };

  const renderCurriculumContent = () => {
    if (activeModal === 'graphic') {
      return (
        <div className="curriculum-detail">
          <h3>Graphic Designing Course Syllabus</h3>
          <p className="curriculum-subtitle">30 Days Intensive Professional Training</p>
          
          <div className="syllabus-grid">
            <div className="syllabus-software-section">
              <h4>Software Modules</h4>
              
              <div className="software-block">
                <h5>Adobe Photoshop</h5>
                <ul>
                  <li>Workspace, canvas setup & file formatting</li>
                  <li>Selections, layers, masking & compositing</li>
                  <li>Advanced retouching, cropping & skin smoothing</li>
                  <li>Color matching, adjustment layers & blend modes</li>
                  <li>Creating social media creatives, flyers, & poster art</li>
                </ul>
              </div>

              <div className="software-block">
                <h5>Adobe Illustrator</h5>
                <ul>
                  <li>Vector graphics creation & Pen Tool mastery</li>
                  <li>Shapes, pathfinder, alignment & grid systems</li>
                  <li>Typography styles, kerning & font pairing</li>
                  <li>Vector logo design & complete branding guides</li>
                  <li>Designing business cards, brochures, & packaging</li>
                </ul>
              </div>
            </div>

            <div className="syllabus-theory-section">
              <h4>Detailed Core Curriculum</h4>
              
              <div className="theory-block">
                <h5>Typography</h5>
                <p>Learn hierarchy, leading, tracking, and selecting high-converting typefaces for branding and digital ads.</p>
              </div>

              <div className="theory-block">
                <h5>Color Theory</h5>
                <p>Master color harmonies, RGB vs. CMYK, psychology of colors, and building custom brand color palettes.</p>
              </div>

              <div className="theory-block">
                <h5>Print & Digital Design Rules</h5>
                <p>Understand bleed lines, print specifications, resolution (72 vs. 300 DPI), and standard digital asset aspect ratios.</p>
              </div>

              <div className="theory-block">
                <h5>Brand Identity Development</h5>
                <p>Learn how to take a client brief and transform it into logo marks, guidelines, stationery, and corporate kits.</p>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (activeModal === 'video') {
      return (
        <div className="curriculum-detail">
          <h3>Video Editing Course Syllabus</h3>
          <p className="curriculum-subtitle">30 Days Intensive Professional Training</p>

          <div className="syllabus-grid">
            <div className="syllabus-software-section">
              <h4>Software Modules</h4>

              <div className="software-block">
                <h5>Adobe Premiere Pro / DaVinci Resolve</h5>
                <ul>
                  <li>Project creation, bin organisation & footage import</li>
                  <li>Cutting, trimming, timeline editing & pacing</li>
                  <li>Audio scrubbing, sound design, voiceover levels & SFX</li>
                  <li>Multicam editing, proxy workflows & project archiving</li>
                  <li>Exporting configurations for YouTube, reels, and TV</li>
                </ul>
              </div>

              <div className="software-block">
                <h5>Adobe After Effects</h5>
                <ul>
                  <li>Comp setups, layers, keyframing & interpolation</li>
                  <li>Lower thirds, text animations & title designs</li>
                  <li>Masking, tracking, rotoscoping & expressions</li>
                  <li>Visual effects (VFX), chroma keying (green screen)</li>
                  <li>Rendering files and Dynamic Link with Premiere Pro</li>
                </ul>
              </div>
            </div>

            <div className="syllabus-theory-section">
              <h4>Detailed Core Curriculum</h4>

              <div className="theory-block">
                <h5>Timeline & Sequence</h5>
                <p>Master non-linear editing pacing, three-point editing, J-cuts, L-cuts, and narrative storytelling structures.</p>
              </div>

              <div className="theory-block">
                <h5>Cuts & Transitions</h5>
                <p>Learn when to cut, editing on action, using match cuts, jump cuts, and incorporating smooth visual transitions.</p>
              </div>

              <div className="theory-block">
                <h5>Audio Sync & Sound Design</h5>
                <p>Synchronize audio tracks, utilize ambient sounds, perform dialogue leveling, and integrate music beats into edits.</p>
              </div>

              <div className="theory-block">
                <h5>Color Grading & LUTS</h5>
                <p>Use DaVinci Resolve and Lumetri Color scopes, perform primary matching, apply custom LUTs, and color grade stylistically.</p>
              </div>

              <div className="theory-block">
                <h5>Logo Animation</h5>
                <p>Build 2D/3D flat logo reveals, integrate branding elements, and use motion vectors for smooth, snappy logo reveals.</p>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className={`modal-container glass-panel ${activeModal === 'image' ? 'modal-image-view' : 'modal-scrollable'}`}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">×</button>
        
        {activeModal === 'image' ? (
          <div className="lightbox-content">
            <img src={modalData.imgUrl} alt={modalData.title} className="lightbox-img" />
            <h4 className="lightbox-title">{modalData.title}</h4>
          </div>
        ) : (
          renderCurriculumContent()
        )}
      </div>
    </div>
  );
}
