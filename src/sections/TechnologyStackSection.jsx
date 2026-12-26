import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { ArrowUpRight } from 'lucide-react'
import { gsap } from '../lib/gsap.js'

const stacks = [
  { category: 'Frontend', index: '01', items: ['React', 'Next.js', 'TypeScript'], note: 'Interfaces / applications / systems' },
  { category: 'Mobile', index: '02', items: ['Flutter', 'React Native'], note: 'Cross-platform / native experiences' },
  { category: 'Backend', index: '03', items: ['Python', 'Node.js', 'PHP'], note: 'Services / APIs / integrations' },
  { category: 'Database', index: '04', items: ['PostgreSQL', 'MySQL', 'Supabase'], note: 'Data / storage / realtime' },
  { category: 'AI', index: '05', items: ['OpenAI', 'LangChain', 'Vector Databases'], note: 'Models / orchestration / retrieval' },
  { category: 'Cloud & DevOps', index: '06', items: ['AWS', 'Vercel', 'Docker', 'GitHub', 'CI/CD'], note: 'Cloud / delivery / automation' },
]

export default function TechnologyStackSection() {
  const sectionRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.utils.toArray('.stack-row', sectionRef.current).forEach((row) => {
      gsap.fromTo(row, { y: 20, opacity: 0.35 }, {
        y: 0,
        opacity: 1,
        duration: 0.68,
        ease: 'power3.out',
        scrollTrigger: { trigger: row, start: 'top 88%', toggleActions: 'play none none reverse' },
      })
    })
  }, { scope: sectionRef, dependencies: [] })

  const activeStack = stacks[activeIndex]

  return (
    <section className="technology-section" id="technology" aria-labelledby="technology-title" ref={sectionRef}>
      <div className="technology-section__glow" aria-hidden="true" />
      <div className="page-container">
        <header className="technology-heading">
          <div>
            <p className="technology-heading__eyebrow mono-label"><span /> TECHNOLOGY / TOOLKIT</p>
            <h2 id="technology-title">The right tools.<br /><span>Purposefully applied.</span></h2>
          </div>
          <p>Technologies selected to fit the product, the team and the work ahead.</p>
        </header>

        <div className="technology-layout">
          <div className="stack-list" role="group" aria-label="Technology categories">
            {stacks.map((stack, index) => (
              <button className={`stack-row${activeIndex === index ? ' is-active' : ''}`} type="button" key={stack.index} aria-pressed={activeIndex === index} onClick={() => setActiveIndex(index)}>
                <span className="stack-row__number mono-label">{stack.index}</span>
                <span className="stack-row__content">
                  <span className="stack-row__category">{stack.category}</span>
                  <span className="stack-row__items">{stack.items.map((item) => <span key={item}>{item}</span>)}</span>
                </span>
                <ArrowUpRight className="stack-row__arrow" size={17} aria-hidden="true" />
              </button>
            ))}
          </div>

          <div className="stack-orbit" aria-live="polite">
            <div className="stack-orbit__top mono-label"><span>TECHNICAL SYSTEM / {activeStack.index}</span><span>ADAPTABLE BY DESIGN</span></div>
            <div className="stack-orbit__visual" aria-hidden="true">
              <div className="stack-orbit__ring stack-orbit__ring--outer" />
              <div className="stack-orbit__ring stack-orbit__ring--inner" />
              <div className="stack-orbit__axis stack-orbit__axis--one" />
              <div className="stack-orbit__axis stack-orbit__axis--two" />
              <div className="stack-orbit__core"><span>{activeStack.index}</span></div>
              <span className="stack-orbit__node stack-orbit__node--one" />
              <span className="stack-orbit__node stack-orbit__node--two" />
              <span className="stack-orbit__node stack-orbit__node--three" />
            </div>
            <div className="stack-orbit__readout">
              <span className="mono-label">{activeStack.category.toUpperCase()}</span>
              <p>{activeStack.note}</p>
            </div>
            <div className="stack-orbit__bottom mono-label"><span>MODULAR / INTEROPERABLE</span><span>06 CATEGORIES</span></div>
          </div>
        </div>
      </div>
    </section>
  )
}
