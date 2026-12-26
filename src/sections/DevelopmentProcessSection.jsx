import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/gsap.js'

const steps = [
  { number: '01', name: 'Understand', detail: 'Listen closely to the people, context and goals.' },
  { number: '02', name: 'Discover', detail: 'Find the needs and opportunities worth solving.' },
  { number: '03', name: 'Plan', detail: 'Set scope, architecture and a clear route forward.' },
  { number: '04', name: 'Design', detail: 'Shape useful flows and thoughtful interfaces.' },
  { number: '05', name: 'Build', detail: 'Engineer, integrate and refine the solution.' },
  { number: '06', name: 'Evolve', detail: 'Learn from use and make the system better.' },
]

export default function DevelopmentProcessSection() {
  const sectionRef = useRef(null)

  useGSAP(() => {
    const section = sectionRef.current
    const progress = section?.querySelector('.process-timeline__progress')
    if (!section || !progress || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const media = gsap.matchMedia(section)
    media.add({
      compact: '(max-width: 720px)',
      wide: '(min-width: 721px)',
    }, ({ conditions }) => {
      const compact = conditions.compact
      gsap.fromTo(progress,
        compact ? { scaleY: 0 } : { scaleX: 0 },
        {
          scaleX: compact ? 1 : undefined,
          scaleY: compact ? 1 : undefined,
          ease: 'none',
          scrollTrigger: {
            trigger: section.querySelector('.process-timeline'),
            start: 'top 76%',
            end: 'bottom 74%',
            scrub: 0.7,
          },
        },
      )

      gsap.utils.toArray('.process-step', section).forEach((step) => {
        gsap.fromTo(step,
          { y: compact ? 14 : 22, opacity: 0.3 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: { trigger: step, start: 'top 88%', toggleActions: 'play none none reverse' },
          },
        )
      })
    })

    return () => media.revert()
  }, { scope: sectionRef, dependencies: [] })

  return (
    <section className="process-section" id="process" aria-labelledby="process-title" ref={sectionRef}>
      <div className="process-section__glow" aria-hidden="true" />
      <div className="page-container">
        <header className="process-heading">
          <div>
            <p className="process-heading__eyebrow mono-label"><span /> DEVELOPMENT PROCESS / 06</p>
            <h2 id="process-title">A clear path<br /><span>from idea to impact.</span></h2>
          </div>
          <p className="process-heading__note">A considered process keeps the right questions, decisions and people in view at every stage.</p>
        </header>

        <div className="process-timeline">
          <div className="process-timeline__track" aria-hidden="true">
            <span className="process-timeline__base" />
            <span className="process-timeline__progress" />
          </div>
          <ol className="process-timeline__steps">
            {steps.map((step) => (
              <li className="process-step" key={step.number}>
                <span className="process-step__node" aria-hidden="true"><i /></span>
                <span className="process-step__number mono-label">{step.number}</span>
                <h3>{step.name}</h3>
                <p>{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="process-footer mono-label" aria-hidden="true">
          <span>FROM FIRST QUESTION</span><i /><span>TO WHAT COMES NEXT</span>
        </div>
      </div>
    </section>
  )
}
