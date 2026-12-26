import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'

const navLinks = [
  ['Work', '#work'],
  ['Services', '#services'],
  ['Solutions', '#solutions'],
  ['About', '#about'],
  ['Leadership', '#leadership'],
  ['Process', '#process'],
  ['Technology', '#technology'],
  ['Why Solvian', '#why-solvian'],
]

const projectLinks = [
  ['Print Your Tees', 'https://www.printyourtees.com/'],
  ['Naqsh-e-Noor', 'https://naqsh-e-noor.in/'],
]

const currentYear = new Date().getFullYear()

export default function ContactSection() {
  return (
    <>
      <section className="contact-section" id="contact" aria-labelledby="contact-title">
        <div className="contact-section__glow" aria-hidden="true" />
        <div className="page-container">
          <p className="contact-section__eyebrow mono-label"><span /> THE NEXT GOOD THING STARTS HERE</p>
          <div className="contact-section__main">
            <div className="contact-section__copy">
              <h2 id="contact-title"><span>HAVE AN IDEA</span><span>WORTH BUILDING?</span></h2>
              <p>Let's turn your vision into a powerful digital solution.</p>
              <a className="contact-section__cta" href="https://www.solviantechnologies.com/start-a-project.html">
                <span>START A PROJECT</span><ArrowUpRight size={19} strokeWidth={1.8} aria-hidden="true" />
              </a>
            </div>

            <div className="contact-object" aria-hidden="true">
              <div className="contact-object__halo" />
              <div className="contact-object__ring contact-object__ring--one" />
              <div className="contact-object__ring contact-object__ring--two" />
              <div className="contact-object__core"><i /></div>
              <span className="contact-object__axis contact-object__axis--one" />
              <span className="contact-object__axis contact-object__axis--two" />
              <span className="contact-object__marker contact-object__marker--one">01</span>
              <span className="contact-object__marker contact-object__marker--two">∞</span>
            </div>
          </div>

          <div className="contact-details">
            <div className="contact-details__brand">
              <span className="contact-details__symbol" aria-hidden="true">S</span>
              <div><strong>Solvian Technologies</strong><span>Technology, shaped around business.</span></div>
            </div>
            <a href="mailto:business.solviantechnologies@gmail.com" className="contact-details__item">
              <Mail size={15} aria-hidden="true" /><span className="contact-details__label mono-label">EMAIL</span><span>business.solviantechnologies@gmail.com</span><ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a href="tel:+916389372577" className="contact-details__item">
              <Phone size={15} aria-hidden="true" /><span className="contact-details__label mono-label">PHONE</span><span>+91 63893 72577</span><ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a href="https://www.solviantechnologies.com/" className="contact-details__item" target="_blank" rel="noreferrer noopener">
              <ArrowUpRight size={15} aria-hidden="true" /><span className="contact-details__label mono-label">WEB</span><span>solviantechnologies.com</span><ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <div className="contact-details__item contact-details__location">
              <MapPin size={15} aria-hidden="true" /><span className="contact-details__label mono-label">LOCATION</span><span>India <i /> Serving Globally</span>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-footer__main page-container">
          <div className="site-footer__identity">
            <a className="site-footer__wordmark" href="#top"><span aria-hidden="true">S</span> SOLVIAN</a>
            <p>Independent thinking.<br />Purpose-built technology.</p>
          </div>

          <nav className="site-footer__nav" aria-label="Footer navigation">
            <h2 className="mono-label">EXPLORE</h2>
            {navLinks.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
          </nav>

          <nav className="site-footer__projects" aria-label="Selected projects">
            <h2 className="mono-label">SELECTED PROJECTS</h2>
            {projectLinks.map(([label, href]) => <a href={href} target="_blank" rel="noreferrer noopener" key={href}>{label}<ArrowUpRight size={13} aria-hidden="true" /></a>)}
          </nav>

          <div className="site-footer__contact">
            <h2 className="mono-label">SAY HELLO</h2>
            <a href="mailto:business.solviantechnologies@gmail.com">business.solviantechnologies@gmail.com</a>
            <a href="tel:+916389372577">+91 63893 72577</a>
            <span>India · Serving Globally</span>
          </div>
        </div>

        <div className="site-footer__bottom page-container mono-label">
          <span>© {currentYear} SOLVIAN TECHNOLOGIES. ALL RIGHTS RESERVED.</span>
          <a href="#top">BACK TO TOP <span aria-hidden="true">↑</span></a>
          <span>BUILT WITH INTENT</span>
        </div>
      </footer>
    </>
  )
}
