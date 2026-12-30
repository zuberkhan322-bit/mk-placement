import './ServicesStrip.css'

const services = [
  {
    title: 'Manpower Sourcing',
    description: 'Identify and source the right talent for your needs.',
    icon: <><circle cx="9" cy="8" r="4" /><circle cx="23" cy="8" r="4" /><path d="M2 25v-3a7 7 0 0 1 14 0v3zM17 17a7 7 0 0 1 13 5v3h-8" /></>
  },
  {
    title: 'Screening & Selection',
    description: 'Skill assessment, interviews and trade testing.',
    icon: <><circle cx="13" cy="13" r="8" /><path d="m19 19 8 8M9 13h8M13 9v8" /></>
  },
  {
    title: 'Visa & Mobilization',
    description: 'Complete documentation and travel support.',
    icon: <><path d="m2 16 28-12-9 26-5-10-14-4Z" /><path d="m16 20 7-9" /></>
  },
  {
    title: 'Onboarding Support',
    description: 'Pre-departure briefing and employer coordination.',
    icon: <><circle cx="10" cy="9" r="4" /><circle cx="23" cy="9" r="4" /><path d="M2 26v-3a8 8 0 0 1 16 0v3zM18 18a8 8 0 0 1 12 6v2h-8" /></>
  },
  {
    title: 'Ongoing Assistance',
    description: 'Post-deployment support for a smooth engagement.',
    icon: <><path d="M5 17v-3a11 11 0 0 1 22 0v3M5 17H3v7h6v-7H5ZM27 17h2v7h-6v-7h4ZM23 25a8 8 0 0 1-7 4h-3" /></>
  }
]

function ServicesStrip() {
  return (
    <section className="services-strip" aria-label="Recruitment services">
      <div className="services-strip-inner">
        {services.map((service) => (
          <article className="service-item" key={service.title}>
            <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {service.icon}
            </svg>
            <div>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ServicesStrip
