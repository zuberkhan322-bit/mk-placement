import './ProcessSection.css'

const steps = [
  {
    title: 'Submit Requirement',
    description: 'Share your manpower needs with us.',
    icon: <><path d="M9 3h10l5 5v21H8V3z" /><path d="M18 3v6h6M12 15h8M12 20h8" /></>
  },
  {
    title: 'Sourcing & Screening',
    description: 'We find, assess and shortlist suitable candidates.',
    icon: <><circle cx="13" cy="12" r="7" /><path d="m18 17 7 7M10 12h6M13 9v6M4 28v-2a8 8 0 0 1 16 0v2" /></>
  },
  {
    title: 'Documentation & Visa',
    description: 'Complete paperwork and visa processing.',
    icon: <><rect x="6" y="3" width="20" height="26" rx="2" /><path d="M11 10h10M11 15h10M11 20h6M11 25h10" /></>
  },
  {
    title: 'Deployment',
    description: 'Candidates travel and join your project on time.',
    icon: <><path d="m3 15 26-11-9 25-5-10-12-4Z" /><path d="m15 19 8-9" /></>
  }
]

function ProcessSection() {
  return (
    <section className="process-section" aria-labelledby="process-title">
      <span className="process-eyebrow">OUR PROCESS</span>
      <h2 id="process-title">A Simple & Reliable Recruitment Process</h2>
      <p className="process-intro">A transparent and efficient process from requirement to deployment.</p>

      <div className="process-steps">
        {steps.map((step, index) => (
          <div className="process-step-wrap" key={step.title}>
            <article className="process-step">
              <svg className="process-card-shape" viewBox="0 0 1000 360" preserveAspectRatio="none" aria-hidden="true">
                <path d="M40 2H880C902 2 920 16 920 36V126L998 180L920 234V324C920 344 902 358 880 358H40C18 358 2 342 2 320V40C2 18 18 2 40 2Z" />
              </svg>
              <span className="process-icon">
                <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {step.icon}
                </svg>
              </span>
              <span className="process-divider" aria-hidden="true"></span>
              <div className="process-copy">
                <span className="process-number">{String(index + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ProcessSection
