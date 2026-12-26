import { lazy, Suspense } from 'react'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import SiteNavigation from '../components/SiteNavigation.jsx'

const MetallicCore = lazy(() => import('../components/MetallicCore.jsx'))

export default function HeroSection() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <SiteNavigation />

      <div className="hero__grid page-container">
        <div className="hero__copy">
          <div className="hero__index mono-label motion-fade">
            <span className="hero__status-dot" />
            <span>INDEPENDENT DIGITAL STUDIO</span>
            <span className="hero__index-divider">/</span>
            <span>SYSTEM 01</span>
          </div>

          <h1 className="hero__title motion-rise" id="hero-title">
            <span>WE ENGINEER</span>
            <span>DIGITAL POSSIBILITIES.</span>
          </h1>

          <div className="hero__details motion-rise">
            <p className="hero__statement">Specialized Digital Solutions. Engineered for Your Business.</p>
            <p className="hero__description">
              We transform ambitious ideas and complex business challenges into intelligent, scalable digital products.
            </p>
            <div className="hero__actions">
              <a className="button button--primary" href="#contact">
                START A PROJECT
                <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
              </a>
              <a className="button button--quiet" href="#work">
                EXPLORE OUR WORK
                <ArrowDownRight size={16} strokeWidth={1.8} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <Suspense fallback={<div className="hero-object-placeholder" />}><MetallicCore /></Suspense>
          <div className="hero__visual-label hero__visual-label--top mono-label" aria-hidden="true">
            <span>FORM / 001</span>
            <span>CHROME · CERAMIC · LIGHT</span>
          </div>
          <div className="hero__visual-label hero__visual-label--bottom mono-label" aria-hidden="true">
            <span>X +00.084°</span>
            <span>Y −00.231°</span>
          </div>
          <span className="hero__crosshair hero__crosshair--one" aria-hidden="true" />
          <span className="hero__crosshair hero__crosshair--two" aria-hidden="true" />
        </div>
      </div>

      <div className="hero__footer page-container mono-label" aria-hidden="true">
        <span>CREATIVE TECHNOLOGY / DIGITAL CRAFT</span>
        <span className="hero__scroll-cue"><span /> MOVE TO INTERACT</span>
        <span>© SOLVIAN TECHNOLOGIES</span>
      </div>
    </section>
  )
}





