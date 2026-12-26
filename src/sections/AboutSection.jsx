export default function AboutSection() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="about-section__glow" aria-hidden="true" />
      <div className="page-container">
        <header className="about-heading">
          <div className="about-heading__label mono-label"><span /> ABOUT / SOLVIAN</div>
          <h2 id="about-title">Technology,<br /><span>shaped around business.</span></h2>
          <p className="about-heading__statement">
            Solvian Technologies is a software development and technology solutions company focused on building scalable, intelligent and customized digital products.
          </p>
        </header>

        <div className="about-principles">
          <article className="about-principle about-principle--mission">
            <div className="about-principle__meta mono-label"><span>01</span> MISSION</div>
            <p>To empower businesses through reliable, innovative and purpose-built technology solutions.</p>
            <span className="about-principle__mark" aria-hidden="true">M<span>.</span></span>
          </article>
          <article className="about-principle about-principle--vision">
            <div className="about-principle__meta mono-label"><span>02</span> VISION</div>
            <p>To become a trusted technology partner for businesses seeking digital transformation, operational efficiency and sustainable growth.</p>
            <span className="about-principle__mark" aria-hidden="true">V<span>.</span></span>
          </article>
        </div>

        <div className="about-signature mono-label" aria-hidden="true">
          <span>SCALABLE SYSTEMS</span><i /><span>INTELLIGENT PRODUCTS</span><i /><span>BUILT WITH INTENT</span>
        </div>
      </div>
    </section>
  )
}
