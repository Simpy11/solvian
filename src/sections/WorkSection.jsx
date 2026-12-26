import ProjectStack from '../components/ProjectStack.jsx'

export default function WorkSection() {
  return (
    <section className="work-section" id="work" aria-labelledby="work-title">
      <header className="work-heading page-container">
        <div>
          <p className="work-heading__eyebrow mono-label">WORK / SELECTED PROJECTS</p>
          <h2 className="work-heading__title" id="work-title">Built to<br /><span>make an impact.</span></h2>
        </div>
        <p className="work-heading__intro">
          Two distinct worlds. Thoughtfully engineered digital experiences made to move ideas forward.
        </p>
      </header>
      <ProjectStack />
    </section>
  )
}
