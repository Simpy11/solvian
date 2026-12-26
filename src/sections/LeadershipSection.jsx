const leaders = [
  { name: 'Rudra Miyani', role: 'Founder & CTO', initials: 'RM', code: 'LEAD / 01', tone: 'copper' },
  { name: 'Rishabh Singh Yadav', role: 'Co-Founder & CEO', initials: 'RSY', code: 'LEAD / 02', tone: 'steel' },
  { name: 'Simi Samal', role: 'Managing Director', initials: 'SS', code: 'LEAD / 03', tone: 'amber' },
  { name: 'Tanya Kharb', role: 'General Manager', initials: 'TK', code: 'LEAD / 04', tone: 'smoke' },
]

function PortraitPlaceholder({ leader }) {
  return (
    <div className={`leader-portrait leader-portrait--${leader.tone}`} role="img" aria-label={`Portrait placeholder for ${leader.name}`}>
      <div className="leader-portrait__grid" aria-hidden="true" />
      <div className="leader-portrait__halo" aria-hidden="true" />
      <span className="leader-portrait__initials" aria-hidden="true">{leader.initials}</span>
      <span className="leader-portrait__label mono-label">PORTRAIT / PLACEHOLDER</span>
      <span className="leader-portrait__code mono-label">{leader.code}</span>
      <span className="leader-portrait__corner leader-portrait__corner--tl" aria-hidden="true" />
      <span className="leader-portrait__corner leader-portrait__corner--br" aria-hidden="true" />
    </div>
  )
}

export default function LeadershipSection() {
  return (
    <section className="leadership-section" id="leadership" aria-labelledby="leadership-title">
      <div className="page-container">
        <header className="leadership-heading">
          <div>
            <p className="leadership-heading__eyebrow mono-label"><span /> LEADERSHIP / THE PEOPLE BEHIND THE WORK</p>
            <h2 id="leadership-title">Steady hands.<br /><span>Clear direction.</span></h2>
          </div>
          <p className="leadership-heading__note">A focused leadership team guiding the strategy, engineering and delivery behind Solvian Technologies.</p>
        </header>

        <div className="leadership-grid">
          {leaders.map((leader, index) => (
            <article className={`leader-card leader-card--${leader.tone}`} key={leader.name}>
              <PortraitPlaceholder leader={leader} />
              <div className="leader-card__information">
                <span className="leader-card__number mono-label">0{index + 1} / SOLVIAN</span>
                <h3>{leader.name}</h3>
                <p>{leader.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
