import './PostProcessSections.css'

const benefits = [
  'Verified and skilled workforce',
  'Strong presence in Saudi Arabia & GCC',
  'End-to-end recruitment and deployment',
  'Compliance with international standards',
  'Dedicated support for employers and candidates'
]

const stats = [
  ['5,000+', 'Candidates Deployed'],
  ['100+', 'Global Employers'],
  ['6+', 'GCC Countries'],
  ['10+', 'Years of Experience']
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
            {benefits.map((benefit) => <li key={benefit}><span aria-hidden="true">✓</span>{benefit}</li>)}
          </ul>
        </div>
        <div className="trust-stats">
          {stats.map(([value, label]) => (
            <div className="trust-stat" key={label}>
              <span className="trust-stat-icon" aria-hidden="true">✦</span>
              <p><strong>{value}</strong><span>{label}</span></p>
            </div>
          ))}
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
