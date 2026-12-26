import SolutionShowcase from '../components/SolutionShowcase.jsx'

export default function BusinessSolutionsSection() {
  return (
    <section className="business-solutions" id="solutions" aria-labelledby="business-solutions-title">
      <div className="business-solutions__light" aria-hidden="true" />
      <header className="business-solutions__heading page-container">
        <div className="business-solutions__heading-main">
          <p className="business-solutions__eyebrow mono-label"><span /> BUSINESS SOLUTIONS / 05</p>
          <h2 id="business-solutions-title">
            <span>ONE FOUNDATION.</span>
            <span>ENDLESS <em>POSSIBILITIES.</em></span>
          </h2>
        </div>
        <p className="business-solutions__intro">Proven open-source platforms, configured around the way your business actually works.</p>
      </header>

      <div className="business-solutions__disclosure page-container">
        <span className="business-solutions__disclosure-mark" aria-hidden="true">i</span>
        <p>
          <strong>Third-party open-source platforms.</strong> Solvian customizes and implements these foundations for each client. They remain independent projects—not proprietary Solvian products.
        </p>
        <span className="business-solutions__disclosure-code mono-label">OPEN SOURCE / CLIENT CONFIGURED</span>
      </div>

      <div className="page-container">
        <SolutionShowcase />
      </div>

      <div className="business-solutions__footer page-container mono-label" aria-hidden="true">
        <span>SELECT THE FOUNDATION THAT FITS</span>
        <span>THEN MAKE IT YOURS <i /></span>
      </div>
    </section>
  )
}
