import './IndustriesSection.css'
import constructionImage from '../assets/services/construction.png'
import oilGasImage from '../assets/services/oil-gas.png'
import manufacturingImage from '../assets/services/manufacturing-production.png'
import hospitalityImage from '../assets/services/hospitality.png'
import logisticsImage from '../assets/services/logistic.png'
import mepImage from '../assets/services/mep.png'

const industries = [
  { name: <>Construction<br />& Civil</>, image: constructionImage, icon: <><path d="M3 27h26M6 27V15l10-7 10 7v12M12 27v-7h8v7M2 15h28M5 11h22M8 7h16" /><path d="M5 11V5h22v6M16 5V2" /></> },
  { name: <>Oil, Gas &<br />Petrochemical</>, image: oilGasImage, icon: <><path d="M16 3c-4 6-9 11-9 17a9 9 0 0 0 18 0c0-6-5-11-9-17Z" /><path d="M12 21a4 4 0 0 0 4 4" /></> },
  { name: <>Manufacturing<br />& Production</>, image: manufacturingImage, icon: <><path d="M3 28h26M5 28V15l8 5v-5l8 5V9h6v19" /><path d="M21 5h6v4h-6zM9 24h2M16 24h2M23 24h2" /></> },
  { name: <>Hospitality<br />& Catering</>, image: hospitalityImage, icon: <><path d="M4 19h24a12 12 0 0 0-24 0ZM3 23h26M7 27h18" /><path d="M16 4v3M7 8l2 2M25 8l-2 2" /></> },
  { name: <>Logistics<br />& Transport</>, image: logisticsImage, icon: <><path d="M3 8h16v15H3zM19 13h6l4 5v5h-10z" /><circle cx="9" cy="25" r="2" /><circle cx="24" cy="25" r="2" /></> },
  { name: <>Mechanical, Electrical<br />& Plumbing</>, image: mepImage, icon: <><path d="m19 6 7 7M22 3l7 7-5 5-7-7M17 11 5 23l4 4 12-12M4 24l4 4" /><path d="M5 6a6 6 0 0 0 7 7l4-4a6 6 0 0 0-7-7l3 3-4 4-3-3Z" /></> }
]

function IndustriesSection() {
  return (
    <section className="industries-section" id="industries">
      <div className="industries-intro">
        <span className="industries-eyebrow">INDUSTRIES WE SERVE</span>
        <h2>Manpower Solutions for<br />Multiple Industries</h2>
        <span className="industries-rule" aria-hidden="true"></span>
        <p>We recruit skilled, semi-skilled and general workforce for a wide range of sectors across Saudi Arabia and the Gulf.</p>
      </div>

      <div className="industry-list">
        {industries.map((industry, index) => (
          <article className="industry-card" key={index}>
            <div className="industry-card-copy">
              <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {industry.icon}
              </svg>
              <span className="industry-card-divider" aria-hidden="true"></span>
              <h3>{industry.name}</h3>
            </div>
            <img className="industry-card-image" src={industry.image} alt="" />
          </article>
        ))}
      </div>
    </section>
  )
}

export default IndustriesSection
