import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/gsap.js'

const services = [
  { number: '01', title: 'Web Development & Digital Products', motif: 'web' },
  { number: '02', title: 'Mobile Application Development', motif: 'mobile' },
  { number: '03', title: 'Custom Software Development', motif: 'software' },
  { number: '04', title: 'AI & Automation', motif: 'intelligence' },
  { number: '05', title: 'UI/UX Design', motif: 'interface' },
  { number: '06', title: 'API & Third-Party Integrations', motif: 'integration' },
  { number: '07', title: 'Legacy System Modernization', motif: 'modernize' },
]

function ServiceMark({ type }) {
  return (
    <span className={`service-mark service-mark--${type}`} aria-hidden="true">
      <span className="service-mark__shape" />
      <span className="service-mark__detail" />
      <span className="service-mark__core" />
    </span>
  )
}

export default function ServicesSection() {
  const sectionRef = useRef(null)

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    gsap.utils.toArray('.service-row', sectionRef.current).forEach((row) => {
      gsap.fromTo(row,
        { y: 28, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: row,
            start: 'top 88%',
            toggleActions: 'play none none reverse',
          },
        },
      )
    })
  }, { scope: sectionRef, dependencies: [] })

  return (
    <section className="services-section" id="services" aria-labelledby="services-title" ref={sectionRef}>
      <div className="services-section__glow" aria-hidden="true" />
      <header className="services-heading page-container">
        <div className="services-heading__main">
          <p className="services-heading__eyebrow mono-label"><span /> SERVICES / 07</p>
          <h2 className="services-heading__title" id="services-title">
            <span>TECHNOLOGY THAT</span>
            <span className="services-heading__second-line">MOVES BUSINESS FORWARD.</span>
          </h2>
        </div>
        <p className="services-heading__aside">Capabilities for businesses moving from ambitious ideas to meaningful digital change.</p>
      </header>

      <div className="services-list page-container" role="list">
        {services.map(({ number, title, motif }) => (
          <article className={`service-row service-row--${motif}`} key={number} role="listitem">
            <span className="service-row__number mono-label">{number}</span>
            <ServiceMark type={motif} />
            <h3 className="service-row__title">{title}</h3>
            <span className="service-row__index mono-label" aria-hidden="true">S / {number}</span>
          </article>
        ))}
      </div>

      <div className="services-footer page-container mono-label" aria-hidden="true">
        <span>STRATEGY / DESIGN / ENGINEERING</span>
        <span>BUILT FOR WHAT’S NEXT <i /></span>
      </div>
    </section>
  )
}
