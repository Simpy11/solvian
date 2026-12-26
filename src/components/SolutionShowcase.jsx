import { useState } from 'react'
import { ArrowUpRight, GitBranch } from 'lucide-react'

const solutions = [
  {
    number: '01',
    name: 'School Management System',
    platform: 'Frappe Education',
    repository: 'https://github.com/frappe/education',
    theme: 'education',
    features: ['Student & staff records', 'Admissions & fees', 'Timetables & exams'],
    navigation: ['Overview', 'Students', 'Admissions', 'Academics'],
    preview: {
      overview: [
        ['Student directory', 'Profiles · attendance · records'],
        ['Admissions desk', 'Applications · review · enrollment'],
        ['Academic calendar', 'Courses · schedules · exams'],
      ],
      workflow: ['Application received', 'Review student record', 'Confirm enrollment'],
    },
  },
  {
    number: '02',
    name: 'ERP',
    platform: 'ERPNext',
    repository: 'https://github.com/frappe/erpnext',
    theme: 'erp',
    features: ['Accounting & reports', 'Inventory & orders', 'Projects & manufacturing'],
    navigation: ['Overview', 'Accounts', 'Stock', 'Projects'],
    preview: {
      overview: [
        ['Accounts', 'Transactions · ledgers · reports'],
        ['Order management', 'Stock · suppliers · fulfillment'],
        ['Projects', 'Tasks · timesheets · delivery'],
      ],
      workflow: ['Purchase request', 'Stock allocation', 'Order fulfillment'],
    },
  },
  {
    number: '03',
    name: 'CRM',
    platform: 'Odoo Community',
    repository: 'https://github.com/odoo/odoo',
    theme: 'odoo',
    features: ['CRM & sales apps', 'Website & e-commerce', 'Billing & accounting'],
    navigation: ['Pipeline', 'Contacts', 'Activities', 'Reporting'],
    preview: {
      overview: [
        ['Lead pipeline', 'Capture · qualify · follow up'],
        ['Customer records', 'Contacts · activity · context'],
        ['Connected apps', 'Sales · website · billing'],
      ],
      workflow: ['New opportunity', 'Qualify and assign', 'Prepare next action'],
    },
  },
  {
    number: '04',
    name: 'Customer Support',
    platform: 'Chatwoot',
    repository: 'https://github.com/chatwoot/chatwoot',
    theme: 'chatwoot',
    features: ['Live chat & email', 'Omnichannel inbox', 'Help center'],
    navigation: ['Inbox', 'Contacts', 'Knowledge', 'Reports'],
    preview: {
      overview: [
        ['Team inbox', 'Conversations · channels · ownership'],
        ['Help center', 'Guides · FAQs · self-service'],
        ['Support insights', 'Inbox · team · satisfaction reports'],
      ],
      workflow: ['Conversation arrives', 'Assign to a team', 'Resolve and learn'],
    },
  },
  {
    number: '05',
    name: 'E-commerce',
    platform: 'Medusa',
    repository: 'https://github.com/medusajs/medusa',
    theme: 'medusa',
    features: ['Products & catalog', 'Carts & orders', 'Payments & storefront'],
    navigation: ['Store', 'Products', 'Orders', 'Settings'],
    preview: {
      overview: [
        ['Product catalog', 'Products · variants · pricing'],
        ['Order operations', 'Carts · orders · fulfillment'],
        ['Commerce modules', 'Payments · regions · integrations'],
      ],
      workflow: ['Browse a product', 'Build a cart', 'Pay and fulfill'],
    },
  },
]

function InterfacePreview({ solution }) {
  const [mode, setMode] = useState('overview')
  const currentRows = solution.preview[mode]

  return (
    <div className={`solution-preview solution-preview--${solution.theme}`} role="group" aria-label={`${solution.platform} illustrative interface preview`}>
      <div className="solution-preview__frame">
        <div className="solution-preview__topbar">
          <div className="solution-preview__window-controls" aria-hidden="true"><i /><i /><i /></div>
          <span className="solution-preview__product-name">{solution.platform}</span>
          <span className="solution-preview__preview-badge">ILLUSTRATIVE UI</span>
        </div>

        <div className="solution-preview__workspace">
          <aside className="solution-preview__sidebar" aria-label="Preview navigation">
            <div className="solution-preview__monogram" aria-hidden="true">{solution.platform.charAt(0)}</div>
            <span className="solution-preview__workspace-label">WORKSPACE</span>
            <div className="solution-preview__nav">
              {solution.navigation.map((item, index) => (
                <span className={index === 0 ? 'solution-preview__nav-item is-active' : 'solution-preview__nav-item'} key={item}>
                  <i aria-hidden="true" />{item}
                </span>
              ))}
            </div>
            <span className="solution-preview__sidebar-foot">CONFIG / 0{solution.number}</span>
          </aside>

          <div className="solution-preview__main">
            <div className="solution-preview__toolbar">
              <span className="solution-preview__crumb">YOUR WORKSPACE <b>/</b> {solution.name.toUpperCase()}</span>
              <span className="solution-preview__user" aria-hidden="true">S</span>
            </div>

            <div className="solution-preview__intro">
              <div>
                <span className="solution-preview__section-label">CUSTOMIZED DEPLOYMENT / {solution.number}</span>
                <h3>{mode === 'overview' ? 'Operations overview' : 'Workflow sequence'}</h3>
              </div>
              <div className="solution-preview__mode-switch" role="group" aria-label="Interface preview mode">
                <button type="button" aria-pressed={mode === 'overview'} onClick={() => setMode('overview')}>OVERVIEW</button>
                <button type="button" aria-pressed={mode === 'workflow'} onClick={() => setMode('workflow')}>WORKFLOW</button>
              </div>
            </div>

            <div className={`solution-preview__content solution-preview__content--${mode}`}>
              {mode === 'overview' ? (
                currentRows.map(([title, details], index) => (
                  <div className="solution-preview__module" key={title}>
                    <span className="solution-preview__module-index">0{index + 1}</span>
                    <div>
                      <strong>{title}</strong>
                      <span>{details}</span>
                    </div>
                    <i className="solution-preview__module-mark" aria-hidden="true" />
                  </div>
                ))
              ) : (
                <ol className="solution-preview__flow">
                  {currentRows.map((step, index) => (
                    <li key={step}>
                      <span>0{index + 1}</span>
                      <strong>{step}</strong>
                      {index < currentRows.length - 1 && <i aria-hidden="true" />}
                    </li>
                  ))}
                </ol>
              )}
              <div className="solution-preview__footerline">
                <span>OPEN-SOURCE FOUNDATION</span>
                <span>SOLVIAN CONFIGURATION <i aria-hidden="true" /></span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="solution-preview__edge" aria-hidden="true" />
    </div>
  )
}

export default function SolutionShowcase() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeSolution = solutions[activeIndex]

  return (
    <div className="solutions-showcase">
      <div className="solutions-showcase__selector" role="group" aria-label="Choose a business solution">
        {solutions.map((solution, index) => (
          <div className={`solution-option${activeIndex === index ? ' is-active' : ''}`} key={solution.number}>
            <button
              type="button"
              className="solution-option__select"
              aria-pressed={activeIndex === index}
              onClick={() => setActiveIndex(index)}
            >
              <span className="solution-option__number mono-label">{solution.number}</span>
              <span className="solution-option__body">
                <span className="solution-option__name">{solution.name}</span>
                <span className="solution-option__platform">PLATFORM / {solution.platform}</span>
                <span className="solution-option__feature-label">KEY FEATURES</span>
                <span className="solution-option__features">
                  {solution.features.map((feature) => <span key={feature}>{feature}</span>)}
                </span>
              </span>
              <span className="solution-option__state" aria-hidden="true" />
            </button>
            <a
              className="solution-option__repository"
              href={solution.repository}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`Open the ${solution.platform} GitHub repository in a new tab`}
              title={`View ${solution.platform} on GitHub`}
            >
              <GitBranch size={15} strokeWidth={1.7} aria-hidden="true" />
              <span>GITHUB</span>
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          </div>
        ))}
      </div>

      <div className="solutions-showcase__preview" key={activeSolution.number}>
        <div className="solutions-showcase__preview-heading mono-label">
          <span>INTERFACE PREVIEW</span>
          <span>0{activeIndex + 1} / 05</span>
        </div>
        <InterfacePreview solution={activeSolution} />
        <p className="solutions-showcase__preview-note">Illustrative interface concept. Final screens are configured around each client’s workflows.</p>
      </div>
    </div>
  )
}





