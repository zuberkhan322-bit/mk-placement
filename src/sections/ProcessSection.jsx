import './ProcessSection.css'

const steps = [
  {
    title: 'Submit Requirement',
    description: 'Share your manpower needs with us.'
  },
  {
    title: 'Sourcing & Screening',
    description: 'We find, assess and shortlist suitable candidates.'
  },
  {
    title: 'Documentation & Visa',
    description: 'Complete paperwork and visa processing.'
  },
  {
    title: 'Deployment',
    description: 'Candidates travel and join your project on time.'
  }
]

const processBenefits = [
  {
    title: 'Transparent Process',
    icon: <><path d="M12 2 20 5v6c0 5-3.4 9-8 11-4.6-2-8-6-8-11V5z" /><path d="m8 12 2.5 2.5L16 9" /></>
  },
  {
    title: 'Faster Turnaround',
    icon: <path d="m13 2-9 12h7l-1 8 10-13h-7z" />
  },
  {
    title: 'End-to-End Support',
    icon: <>
      <path d="m2 10 4.5-4.5 4.4 1.3 2.2 1.4 2.6-1.5a2 2 0 0 1 2.2.2l4.4 3.4-2 2.3-4.7 5.2a1.7 1.7 0 0 1-2.4.1l-1.1-1-1 .9a1.7 1.7 0 0 1-2.3-.1l-3.4-3.1-1.8 1.5L1 12.3z" />
      <path d="m6.5 5.5 4.4 3.2a2 2 0 0 0 2.2 0l2.2-1.3M8 12.5l2.5 2.2m.2-4 3 2.6m.2-4 3 2.6m.3-3.6 2.6 2.2" />
    </>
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
              <span className="process-index" aria-hidden="true">{index + 1}</span>
              <span className="process-divider" aria-hidden="true"></span>
              <div className="process-copy">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </article>
          </div>
        ))}
      </div>

      <div className="process-benefits">
        {processBenefits.map((benefit) => (
          <div className="process-benefit" key={benefit.title}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {benefit.icon}
            </svg>
            <span>{benefit.title}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ProcessSection
