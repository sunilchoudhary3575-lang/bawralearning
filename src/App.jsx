import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Courses from './components/Courses';
import Methodology from './components/Methodology';
import Campus from './components/Campus';
import Admissions from './components/Admissions';
import Footer from './components/Footer';
import Modals from './components/Modals';

export default function App() {
  const [activeModal, setActiveModal] = useState(null); // 'graphic' | 'video' | 'image' | null
  const [modalData, setModalData] = useState(null); // { imgUrl, title } for image lightbox

  const handleEnrollClick = () => {
    const element = document.getElementById('enroll-form');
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

  const handleViewCurriculum = (courseId) => {
    setActiveModal(courseId);
  };

  const handleViewImage = (imgUrl, title) => {
    setModalData({ imgUrl, title });
    setActiveModal('image');
  };

  const handleCloseModal = () => {
    setActiveModal(null);
    setModalData(null);
  };

  return (
    <div className="app-wrapper">
      <Header onEnrollClick={handleEnrollClick} />
      
      <main>
        <Hero onEnrollClick={handleEnrollClick} />
        <About />
        <Courses onViewCurriculum={handleViewCurriculum} onEnrollClick={handleEnrollClick} />
        <Methodology />
        <Campus onViewImage={handleViewImage} />
        <Admissions />
      </main>

      <Footer />

      <Modals 
        activeModal={activeModal} 
        modalData={modalData} 
        onClose={handleCloseModal} 
      />
    </div>
  );
}
