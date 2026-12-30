import './JobVacanciesSection.css'

const vacancies = [
  {
    title: 'Construction Supervisor',
    country: 'Saudi Arabia',
    industry: 'Construction',
    openings: '10 Openings',
    salary: 'SAR 4,500 – 6,500',
    initials: 'CS',
    color: 'sand'
  },
  {
    title: 'Welder (6G / 3G)',
    country: 'Saudi Arabia',
    industry: 'Oil & Gas',
    openings: '25 Openings',
    salary: 'SAR 1,800 – 2,400',
    initials: 'WG',
    color: 'steel'
  },
  {
    title: 'Housekeeping Staff',
    country: 'UAE',
    industry: 'Hospitality',
    openings: '30 Openings',
    salary: 'AED 1,200 – 1,500',
    initials: 'HS',
    color: 'teal'
  }
]

function VacancyIcon({ type }) {
  const paths = {
    location: <><path d="M26 13c0 7-10 16-10 16S6 20 6 13a10 10 0 1 1 20 0Z" /><circle cx="16" cy="13" r="3" /></>,
    industry: <><rect x="4" y="10" width="24" height="18" rx="2" /><path d="M10 10V6h12v4M10 17h.01M16 17h.01M22 17h.01M10 22h.01M16 22h.01M22 22h.01" /></>,
    openings: <><circle cx="12" cy="10" r="4" /><path d="M3 27v-2a9 9 0 0 1 18 0v2M22 7a4 4 0 0 1 0 7M25 19a7 7 0 0 1 4 6v2" /></>
  }

  return (
    <svg className="vacancy-meta-icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[type]}
    </svg>
  )
}

function JobVacanciesSection() {
  return (
    <section className="vacancies-section" id="jobs">
      <div className="vacancies-heading">
        <span className="vacancies-eyebrow">CURRENT OPENINGS</span>
        <h2>Latest Job Vacancies<br />in Saudi Arabia & Gulf</h2>
        <p>Explore current job opportunities from our verified overseas employers.</p>
        <a className="vacancies-all-link" href="#jobs">View All Vacancies <span>→</span></a>
      </div>

      <div className="vacancies-list">
        {vacancies.map((job) => (
          <article className="vacancy-card" key={job.title}>
            <div className={`vacancy-avatar ${job.color}`} aria-hidden="true">{job.initials}</div>
            <div className="vacancy-info">
              <h3>{job.title}</h3>
              <div className="vacancy-meta">
                <span><VacancyIcon type="location" />{job.country}</span>
                <span><VacancyIcon type="industry" />{job.industry}</span>
                <span><VacancyIcon type="openings" />{job.openings}</span>
              </div>
            </div>
            <span className="vacancy-salary">Salary: {job.salary}</span>
            <a className="vacancy-apply" href="#contact">Apply Now <span>→</span></a>
          </article>
        ))}
      </div>
    </section>
  )
}

export default JobVacanciesSection
