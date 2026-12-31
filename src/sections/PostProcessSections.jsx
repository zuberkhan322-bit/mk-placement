import './PostProcessSections.css'

const benefits = [
  { text: 'Verified and skilled workforce', icon: <><circle cx="12" cy="8" r="3.2" /><circle cx="5.5" cy="10" r="2.4" /><circle cx="18.5" cy="10" r="2.4" /><path d="M5 20v-1.2a7 7 0 0 1 14 0V20H5Z" /><path d="M1.5 19v-1a4.5 4.5 0 0 1 4-4.5M22.5 19v-1a4.5 4.5 0 0 0-4-4.5" /></> },
  { text: 'End-to-end recruitment and deployment', icon: <><path d="m12 2 9 4.8-9 4.8-9-4.8L12 2Z" /><path d="m3 12 9 4.8 9-4.8M3 17.2 12 22l9-4.8" /></> },
  { text: 'Dedicated support for employers and candidates', icon: <><path d="m2 9 4-4 4 1 2 3 2-2 4-1 4 4-4 5-3-1-3 3a2 2 0 0 1-3-2l-2 1a2 2 0 0 1-3-2l-2-1 2-4Z" /><path d="m8 13 2 2m2-3 3 3m-7 0 2 2" /></> },
  { text: 'Strong presence in Saudi Arabia & GCC', icon: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" /></> },
  { text: 'Compliance with international standards', icon: <><path d="M12 2 20 5v6c0 5-3.5 8.5-8 11-4.5-2.5-8-6-8-11V5l8-3Z" /><path d="m8 12 2.5 2.5L16 9" /></> }
]

const testimonials = [
  ['“MK Placement has been our reliable manpower partner for multiple projects in Saudi Arabia.”', 'Ahmed Al-Harbi', 'Project Manager, Saudi Arabia'],
  ['“Professional, responsive and quality candidates. Highly recommended.”', 'Rakesh Mehta', 'HR Head, UAE'],
  ['“The team handled the entire process smoothly, from selection to deployment.”', 'Faisal Khan', 'Operations Director, KSA']
]

const clients = ['aramco', 'SAUDI BINLADIN GROUP', 'NESMA & PARTNERS', 'sabic', 'ACC', 'Almarai']

function PostProcessSections() {
  return (
    <>
      <section className="trust-section" id="about">
        <div className="trust-copy">
          <span className="closing-eyebrow">WHY CHOOSE MK PLACEMENT</span>
          <h2>Your Trusted Manpower Partner</h2>
          <ul>
            {benefits.map(({ text, icon }) => (
              <li key={text}>
                <span className="trust-benefit-icon" aria-hidden="true"><svg viewBox="0 0 24 24">{icon}</svg></span>
                <span className="trust-benefit-divider" aria-hidden="true"></span>
                <span className="trust-benefit-text">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="testimonials-section" aria-labelledby="testimonials-title">
        <div className="testimonials-heading">
          <span className="closing-eyebrow">TESTIMONIALS</span>
          <h2 id="testimonials-title">What Our<br />Clients Say</h2>
        </div>
        <div className="testimonial-list">
          {testimonials.map(([quote, name, role]) => (
            <article className="testimonial-card" key={name}>
              <span className="quote-mark" aria-hidden="true">“</span>
              <blockquote>{quote}</blockquote>
              <div className="testimonial-author"><span aria-hidden="true">{name.split(' ').map((part) => part[0]).join('')}</span><p><strong>{name}</strong><small>{role}</small></p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="clients-section" aria-label="Our clients">
        <span className="closing-eyebrow">OUR CLIENTS</span>
        <div className="client-wordmarks">
          {clients.map((client) => <span key={client}>{client}</span>)}
        </div>
      </section>

      <section className="hire-cta" id="contact">
        <div>
          <h2>Looking to Hire Manpower for Your Next Project?</h2>
          <p>Get skilled, verified and job-ready candidates from India with complete recruitment support.</p>
        </div>
        <a href="mailto:info@mkplacement.com">Request Manpower <span>→</span></a>
      </section>
    </>
  )
}

export default PostProcessSections
