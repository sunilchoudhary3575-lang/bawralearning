import { useState } from 'react';

export default function Admissions() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    course: 'combo',
    message: ''
  });
  
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const audiences = [
    { label: "Students", icon: "🎓" },
    { label: "Freelancers", icon: "💻" },
    { label: "Business Owners", icon: "📈" },
    { label: "Content Creators", icon: "🎥" },
    { label: "Unemployed Youth", icon: "🚀" }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Clear error for this field
    if (formErrors[name]) {
      setFormErrors({
        ...formErrors,
        [name]: ''
      });
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = "Full Name is required";
    
    if (!formData.phone.trim()) {
      errors.phone = "Phone number is required";
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      errors.phone = "Enter a valid 10-digit Indian phone number";
    }

    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = "Enter a valid email address";
    }

    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm();
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        phone: '',
        email: '',
        course: 'combo',
        message: ''
      });
    }, 1200);
  };

  return (
    <section id="pricing" className="admissions-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <h2>Fees & <span className="text-gradient">Admissions</span></h2>
          <p>Affordable, transparent pricing tailored to jumpstart your career. Select the program that fits your goals.</p>
        </div>

        {/* Who Can Join */}
        <div className="audience-section glass-panel">
          <h3>Who Can Join Bawra Skill House?</h3>
          <div className="audiences-grid">
            {audiences.map((aud, idx) => (
              <div key={idx} className={`float-fast delay-${(idx % 5) + 1}`}>
                <div className="audience-tag">
                  <span className="audience-icon">{aud.icon}</span>
                  <span className="audience-label">{aud.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="pricing-grid grid-2">
          
          <div className="float-medium delay-1" style={{ height: '100%' }}>
            <div className="pricing-card glass-panel" style={{ height: '100%' }}>
              <div className="pricing-header">
                <h3>Single Course</h3>
                <p>Master one domain comprehensively</p>
              </div>
              
              <div className="price-tag">
                <span className="currency">₹</span>
                <span className="amount">19,999</span>
                <span className="tax">all incl.</span>
              </div>

              <ul className="pricing-features">
                <li><span>✓</span> Graphic Designing <strong>OR</strong> Video Editing</li>
                <li><span>✓</span> 30 Days Professional Training</li>
                <li><span>✓</span> Real Project Work & Guidance</li>
                <li><span>✓</span> Placement Support</li>
                <li><span>✓</span> Professional Certificate</li>
              </ul>
              
              <a href="#enroll-form" className="btn btn-secondary w-full">Request Callback</a>
            </div>
          </div>

          <div className="float-medium delay-3" style={{ height: '100%' }}>
            <div className="pricing-card glass-panel popular" style={{ height: '100%' }}>
              <div className="popular-badge">Best Value - 25% Off</div>
              <div className="pricing-header">
                <h3>Combo Course</h3>
                <p>Become a full-stack digital creator</p>
              </div>
              
              <div className="price-tag text-gradient">
                <span className="currency">₹</span>
                <span className="amount">29,999</span>
                <span className="tax">all incl.</span>
              </div>

              <ul className="pricing-features">
                <li><span>✓</span> Graphic Designing <strong>AND</strong> Video Editing</li>
                <li><span>✓</span> Comprehensive 30 Days Double-Track</li>
                <li><span>✓</span> Dual Domain Real Project Work</li>
                <li><span>✓</span> Guaranteed Portfolio Review</li>
                <li><span>✓</span> Priority Placement Assistance</li>
                <li><span>✓</span> Dual Certification</li>
              </ul>
              
              <a href="#enroll-form" className="btn btn-primary w-full">Enroll In Combo</a>
            </div>
          </div>

        </div>

        {/* Admission Form */}
        <div id="enroll-form" className="form-section grid-2">
          <div className="form-intro">
            <h3>Start Your Creative Journey Today</h3>
            <p>
              Fill out this quick application form to request a callback from our admission mentors. We will review your goals and walk you through syllabus details, batch timings, and answers to any questions you have.
            </p>
            <div className="callback-info-item">
              <span className="icon">📞</span>
              <div>
                <h4>Fast Assistance</h4>
                <p>Mentors call back within 24 business hours.</p>
              </div>
            </div>
            <div className="callback-info-item">
              <span className="icon">💡</span>
              <div>
                <h4>Free Counseling</h4>
                <p>Confused about which course is right? Let us help you choose.</p>
              </div>
            </div>
          </div>

          <div className="form-wrapper glass-panel">
            {isSubmitted ? (
              <div className="success-state">
                <div className="success-icon">✓</div>
                <h3>Application Submitted!</h3>
                <p>Thank you for reaching out. An admission mentor from Bawra Skill House will contact you shortly at your provided phone number.</p>
                <button className="btn btn-secondary" onClick={() => setIsSubmitted(false)}>Submit Another Inquiry</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="admission-form">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name" 
                    className={formErrors.name ? 'error' : ''}
                  />
                  {formErrors.name && <span className="error-msg">{formErrors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone" 
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter your 10-digit mobile number" 
                    className={formErrors.phone ? 'error' : ''}
                  />
                  {formErrors.phone && <span className="error-msg">{formErrors.phone}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address (Optional)</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email" 
                    className={formErrors.email ? 'error' : ''}
                  />
                  {formErrors.email && <span className="error-msg">{formErrors.email}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="course">Course of Interest *</label>
                  <select 
                    id="course" 
                    name="course" 
                    value={formData.course}
                    onChange={handleInputChange}
                  >
                    <option value="graphic">Graphic Designing Course (₹19,999)</option>
                    <option value="video">Video Editing Course (₹19,999)</option>
                    <option value="combo">Combo: Graphic + Video (₹29,999)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Brief Message / Goals (Optional)</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about your learning goals..."
                    rows="4"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting Inquiry..." : "Submit Inquiry"}
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
