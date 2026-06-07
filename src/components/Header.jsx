import { useState, useEffect } from 'react';
import logoImg from '../assets/logo.png';

export default function Header({ onEnrollClick }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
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
    <header className={`site-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <a href="#" className="logo" onClick={(e) => handleLinkClick(e, 'hero')}>
          <img src={logoImg} alt="Bawra Skill House Logo" className="logo-img" />
        </a>

        {/* Desktop Nav */}
        <nav className="desktop-nav">
          <a href="#about" onClick={(e) => handleLinkClick(e, 'about')}>About</a>
          <a href="#courses" onClick={(e) => handleLinkClick(e, 'courses')}>Courses</a>
          <a href="#methodology" onClick={(e) => handleLinkClick(e, 'methodology')}>Methodology</a>
          <a href="#campus" onClick={(e) => handleLinkClick(e, 'campus')}>Campus</a>
          <a href="#pricing" onClick={(e) => handleLinkClick(e, 'pricing')}>Fees</a>
          <button className="btn btn-secondary btn-sm" onClick={(e) => handleLinkClick(e, 'campus')}>Book Tour</button>
          <button className="btn btn-primary btn-sm" onClick={onEnrollClick}>Enroll Now</button>
        </nav>

        {/* Mobile menu toggle */}
        <button 
          className={`mobile-toggle ${isMobileMenuOpen ? 'open' : ''}`} 
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Nav */}
      <div className={`mobile-nav ${isMobileMenuOpen ? 'active' : ''}`}>
        <a href="#about" onClick={(e) => handleLinkClick(e, 'about')}>About</a>
        <a href="#courses" onClick={(e) => handleLinkClick(e, 'courses')}>Courses</a>
        <a href="#methodology" onClick={(e) => handleLinkClick(e, 'methodology')}>Methodology</a>
        <a href="#campus" onClick={(e) => handleLinkClick(e, 'campus')}>Campus</a>
        <a href="#pricing" onClick={(e) => handleLinkClick(e, 'pricing')}>Fees</a>
        <div className="mobile-actions">
          <button className="btn btn-secondary" onClick={(e) => handleLinkClick(e, 'campus')}>Book Tour</button>
          <button className="btn btn-primary" onClick={onEnrollClick}>Enroll Now</button>
        </div>
      </div>
    </header>
  );
}
