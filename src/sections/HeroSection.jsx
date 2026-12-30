
import './HeroSection.css'
import heroImage from '../assets/hero.png'

const statistics = [
  {
    label: 'Candidates Placed',
    value: '5,000+',
    icon: (
      <>
        <circle cx="10" cy="8" r="4" />
        <circle cx="22" cy="8" r="4" />
        <path d="M2 25v-3a8 8 0 0 1 16 0v3z" />
        <path d="M17 16a8 8 0 0 1 13 6v3h-8" />
      </>
    )
  },
  {
    label: 'Trusted Employers',
    value: '100+',
    icon: (
      <>
        <path d="M3 12l7-6 6 4 5-2 8 5-9 10-8-4-5 2z" />
        <path d="M10 6l5 6 5-2M12 19l5 4M17 15l5 4" />
      </>
    )
  },
  {
    label: 'Our Presence',
    value: 'GCC Countries',
    icon: (
      <>
        <circle cx="16" cy="16" r="13" />
        <path d="M3 16h26M16 3c-7 7-7 19 0 26M16 3c7 7 7 19 0 26M5 9h22M5 23h22" />
      </>
    )
  },
  {
    label: 'Industry Experience',
    value: '10+ Years',
    icon: (
      <>
        <rect x="4" y="6" width="24" height="23" rx="2" />
        <path d="M10 3v6M22 3v6M4 13h24M10 18h4M19 18h3M10 23h4" />
      </>
    )
  }
]

function HeroSection() {
  return (
    <section className="hero-section" id="home">
      <img
        className="hero-image"
        src={heroImage}
        alt="Skilled overseas workers ready for global opportunities"
      />
      <div className="container hero-container">

        <div className="hero-content">

          <span className="hero-label">
            OVERSEAS MANPOWER RECRUITMENT
          </span>

          <h1>
            Connecting Skilled
            <br />
            Talent with Global
            <br />
            <span>Opportunities</span>
          </h1>

          <p className="hero-description">
            We provide reliable, skilled and verified manpower from
            India for leading companies across Saudi Arabia and the Gulf.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="hero-btn hero-btn-primary">
              Hire Manpower
              <span>→</span>
            </a>

            <a href="#jobs" className="hero-btn hero-btn-secondary">
              Find Jobs Abroad
              <span>→</span>
            </a>
          </div>

          <div className="hero-statistics">
            {statistics.map((item) => (
              <div className="hero-stat" key={item.label}>

                <svg
                  className="hero-stat-icon"
                  viewBox="0 0 32 32"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {item.icon}
                </svg>

                <div className="hero-stat-content">
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>

              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}

export default HeroSection
