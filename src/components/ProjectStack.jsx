import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/gsap.js'

const projects = [
  {
    number: '01',
    name: 'PRINT YOUR TEES',
    category: 'Apparel & Custom Printing',
    description: 'A custom apparel printing e-commerce platform featuring product browsing, custom T-shirt design submissions, artwork uploads and WhatsApp inquiries.',
    href: 'https://www.printyourtees.com/',
    type: 'tees',
  },
  {
    number: '02',
    name: 'NAQSH-E-NOOR',
    category: 'Fashion, Handicrafts & Embroidery',
    description: 'A premium handcrafted embroidery brand showcase featuring product collections, custom orders and WhatsApp inquiries.',
    href: 'https://naqsh-e-noor.in/',
    type: 'naqsh',
  },
]

function TeeArtwork() {
  return (
    <div className="project-art project-art--tees" aria-hidden="true">
      <div className="project-art__caption">
        <span>MADE TO BE WORN</span>
        <span>PRINT / 01</span>
      </div>
      <div className="tee-art__orbit tee-art__orbit--one" />
      <div className="tee-art__orbit tee-art__orbit--two" />
      <div className="tee-art__shirt">
        <svg viewBox="0 0 300 320" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M104 28 126 17c7 20 17 31 24 31s17-11 24-31l22 11 67 35-31 57-31-15v177H99V105l-31 15-31-57 67-35Z" fill="url(#tee-metal)" />
          <path d="M126 18c5 18 16 30 24 30s19-12 24-30" stroke="#fff" strokeOpacity=".72" strokeWidth="3" />
          <path d="M99 104v153m102-153v153" stroke="#fff" strokeOpacity=".3" strokeWidth="2" />
          <path d="m43 63 33 55m181-55-33 55" stroke="#fff" strokeOpacity=".42" strokeWidth="2" />
          <path d="M136 125h28v42h-28z" fill="#f45a2a" fillOpacity=".92" />
          <path d="M143 137h14m-14 7h14m-14 7h10" stroke="#1b1715" strokeWidth="2" />
          <defs>
            <linearGradient id="tee-metal" x1="46" y1="18" x2="246" y2="260" gradientUnits="userSpaceOnUse">
              <stop stopColor="#f0ede7" />
              <stop offset=".45" stopColor="#a9aaab" />
              <stop offset="1" stopColor="#65676a" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="tee-art__side-note"><span>01</span><i />CUSTOM<br />APPAREL</div>
      <span className="tee-art__stamp">PYT</span>
    </div>
  )
}

function EmbroideryArtwork() {
  return (
    <div className="project-art project-art--naqsh" aria-hidden="true">
      <div className="project-art__caption">
        <span>CRAFTED BY HAND</span>
        <span>STITCH / 02</span>
      </div>
      <div className="naqsh-art__field">
        <div className="naqsh-art__halo naqsh-art__halo--outer" />
        <div className="naqsh-art__halo naqsh-art__halo--middle" />
        <div className="naqsh-art__rosette">
          {Array.from({ length: 16 }, (_, index) => (
            <span key={index} style={{ '--stitch-index': index }} />
          ))}
        </div>
        <div className="naqsh-art__core">N</div>
      </div>
      <div className="naqsh-art__side-note">THREAD<br /><span>INTO FORM</span></div>
      <span className="naqsh-art__serial">N / N — 002</span>
    </div>
  )
}

function ProjectCard({ project }) {
  return (
    <a
      className={`work-card work-card--${project.type}`}
      href={project.href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={`Open ${project.name} live website in a new tab`}
    >
      <div className="work-card__face">
        <div className="work-card__masthead mono-label">
          <span>PROJECT / {project.number}</span>
          <span className="work-card__live">LIVE SITE <ArrowUpRight size={13} aria-hidden="true" /></span>
        </div>
        {project.type === 'tees' ? <TeeArtwork /> : <EmbroideryArtwork />}
        <div className="work-card__information">
          <div className="work-card__title-group">
            <h3>{project.name}</h3>
            <p className="work-card__category">{project.category}</p>
          </div>
          <p className="work-card__description">{project.description}</p>
          <span className="work-card__open" aria-hidden="true"><ArrowUpRight size={19} strokeWidth={1.7} /></span>
        </div>
      </div>
    </a>
  )
}

export default function ProjectStack() {
  const sequenceRef = useRef(null)
  const stageRef = useRef(null)

  useGSAP(() => {
    const sequence = sequenceRef.current
    const stage = stageRef.current
    const cards = gsap.utils.toArray('.work-card', sequence)

    if (!sequence || !stage || cards.length < 2) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      sequence.classList.add('work-sequence--static')
      return
    }

    gsap.set(cards[0], {
      z: 110,
      x: -12,
      rotateX: 3,
      rotateY: -10,
      rotateZ: -4,
      scale: 1,
      opacity: 1,
    })
    gsap.set(cards[1], {
      z: -310,
      x: 42,
      rotateX: -4,
      rotateY: 12,
      rotateZ: 6,
      scale: 0.86,
      opacity: 0.78,
    })

    const transition = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: sequence,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.85,
        invalidateOnRefresh: true,
      },
    })

    transition
      .to(cards[0], {
        z: -720,
        x: -100,
        rotateX: -10,
        rotateY: 21,
        rotateZ: 13,
        scale: 0.72,
        opacity: 0.12,
        duration: 1,
      }, 0)
      .to(cards[1], {
        z: 90,
        x: 0,
        rotateX: 2,
        rotateY: -7,
        rotateZ: -3,
        scale: 1,
        opacity: 1,
        duration: 0.88,
      }, 0.24)
  }, { scope: sequenceRef, dependencies: [] })

  return (
    <div className="work-sequence" ref={sequenceRef}>
      <div className="work-stage" ref={stageRef}>
        <div className="work-stage__ambient" aria-hidden="true" />
        <div className="work-stage__rail">
          <p className="mono-label">SELECTED / 02</p>
          <div className="work-stage__count" aria-hidden="true">
            <span>01</span>
            <i />
            <span>02</span>
          </div>
          <p className="work-stage__rail-note">Digital craft<br />with a point of view.</p>
          <span className="work-stage__coordinate mono-label">Z-DEPTH<br />+00.110 → −00.720</span>
        </div>

        <div className="work-stage__stack-wrap">
          <div className="work-stage__topline mono-label" aria-hidden="true">
            <span>CASE STUDIES / 02</span>
            <span>DRAG · SCROLL · EXPLORE</span>
          </div>
          <div className="project-stack">
            {projects.map((project) => <ProjectCard project={project} key={project.number} />)}
          </div>
          <div className="work-stage__bottomline mono-label" aria-hidden="true">
            <span>INTERACTIVE PROJECT ARCHIVE</span>
            <span>01 — 02</span>
          </div>
        </div>
      </div>
    </div>
  )
}



