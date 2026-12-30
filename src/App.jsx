
import { useState } from 'react'
import logo from './assets/logo.png'
import './App.css'
import HeroSection from './sections/HeroSection'
import ServicesStrip from './sections/ServicesStrip'
import IndustriesSection from './sections/IndustriesSection'
import JobVacanciesSection from './sections/JobVacanciesSection'
import ProcessSection from './sections/ProcessSection'
import PostProcessSections from './sections/PostProcessSections'
import FooterSection from './sections/FooterSection'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="site-header">

        {/* Top Contact Bar */}
        <div className="top-bar">
          <div className="container top-bar-inner">
            <div className="top-brand">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
              </svg>
              <span>Overseas Manpower Recruitment</span>
            </div>

            <div className="top-location">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
                <circle cx="12" cy="10" r="2.2" />
              </svg>
              <span>India | Saudi Arabia | UAE | Kuwait | Qatar | Oman</span>
            </div>

            <div className="top-contact">
              <a href="tel:+919876543210">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 3a14 14 0 0 1-7-7l3-2-3-5Z" />
                </svg>
                +91 98765 43210
              </a>
              <a href="mailto:info@mkplacement.com">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="1.5" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
                info@mkplacement.com
              </a>
            </div>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="navbar">
          <div className="container navbar-inner">

            <a href="/" className="brand" onClick={closeMenu}>
              <img
                src={logo}
                alt="MK Placement"
                className="brand-logo"
              />
            </a>

            <button
              className={`hamburger ${menuOpen ? 'active' : ''}`}
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>

            <div className={`nav-menu ${menuOpen ? 'open' : ''}`}>
              <div className="nav-links">
                <a href="#home" onClick={closeMenu}>Home</a>
                <a href="#about" onClick={closeMenu}>About Us</a>
                <a href="#services" onClick={closeMenu}>Services</a>
                <a href="#industries" onClick={closeMenu}>Industries</a>
                <a href="#jobs" onClick={closeMenu}>Current Vacancies</a>
                <a href="#contact" onClick={closeMenu}>Contact Us</a>
              </div>
            </div>

          </div>
        </nav>
      </header>

      <HeroSection />
      <ServicesStrip />
      <IndustriesSection />
      <JobVacanciesSection />
      <ProcessSection />
      <PostProcessSections />
      <FooterSection />
    </>
  )
}

export default App
