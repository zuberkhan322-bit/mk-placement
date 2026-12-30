import './FooterSection.css'

function FooterSection() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-about">
          <a className="footer-brand" href="#home">MK <span>PLACEMENT</span></a>
          <p>A trusted overseas recruitment partner connecting skilled Indian talent with leading employers across Saudi Arabia and the Gulf.</p>
        </div>
        <div className="footer-column">
          <h2>Quick Links</h2>
          <a href="#home">Home</a><a href="#about">About Us</a><a href="#services">Services</a><a href="#jobs">Job Vacancies</a>
        </div>
        <div className="footer-column">
          <h2>For Employers</h2>
          <a href="#contact">Hire Manpower</a><a href="#process-title">Our Process</a><a href="#industries">Industries</a><a href="#contact">Enquire Now</a>
        </div>
        <div className="footer-column">
          <h2>For Candidates</h2>
          <a href="#jobs">Current Vacancies</a><a href="#jobs">Apply Online</a><a href="#contact">Candidate Support</a>
        </div>
        <div className="footer-column footer-contact">
          <h2>Contact Us</h2>
          <span>New Delhi, India</span>
          <a href="tel:+918652108869">+91 86521 08869</a>
          <a href="mailto:info@mkplacement.com">info@mkplacement.com</a>
        </div>
      </div>
    </footer>
  )
}

export default FooterSection
