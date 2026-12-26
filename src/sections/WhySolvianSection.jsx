const reasons = [
  'Business-First Approach',
  'Customized Solutions',
  'Modern Engineering',
  'Transparent Communication',
  'End-to-End Development',
  'Scalable Architecture',
  'Security & Performance',
  'Long-Term Support',
]

export default function WhySolvianSection() {
  return (
    <section className="why-section" id="why-solvian" aria-labelledby="why-title">
      <div className="why-section__glow" aria-hidden="true" />
      <div className="page-container">
        <header className="why-heading">
          <p className="why-heading__eyebrow mono-label"><span /> WHY SOLVIAN / 08</p>
          <h2 id="why-title">Good technology<br /><span>starts with people.</span></h2>
          <p className="why-heading__aside">A thoughtful partner for the decisions behind every digital product.</p>
        </header>

        <ol className="why-list">
          {reasons.map((reason, index) => (
            <li className="why-item" key={reason}>
              <span className="why-item__number mono-label">0{index + 1}</span>
              <h3>{reason}</h3>
              <span className="why-item__signal" aria-hidden="true"><i /></span>
            </li>
          ))}
        </ol>
        <div className="why-footer mono-label" aria-hidden="true"><span>THOUGHTFUL BY DEFAULT</span><i /><span>ENGINEERED FOR THE LONG TERM</span></div>
      </div>
    </section>
  )
}
