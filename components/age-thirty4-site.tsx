'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Menu, MessageCircle, X } from 'lucide-react'

const pack = [
  { id: 'learn', name: 'Learning platform', category: 'Learn', status: 'Currently in testing', text: 'A learning platform being developed to give learners individual support while helping educators understand where attention is needed.' },
  { id: 'move', name: 'Transport coordination', category: 'Move', status: 'In development', text: 'Tools for organisations that coordinate transport, routes, communication, and service updates.' },
  { id: 'trade', name: 'Local marketplace', category: 'Trade', status: 'In development', text: 'Digital systems that help businesses organise their products and reach customers in more connected local markets.' },
  { id: 'govern', name: 'Public management', category: 'Govern', status: 'In development', text: 'Practical tools that help organisations manage structured processes, records, and approvals.' },
  { id: 'connect', name: 'Community connectivity', category: 'Connect', status: 'In development', text: 'Approaches to improving access, communication, and information for underserved communities.' },
  { id: 'build', name: 'Applied innovation', category: 'Build', status: 'Future work', text: 'Early exploration of practical technology for education, research, and community use.' },
  { id: 'present', name: 'Digital presence', category: 'Present', status: 'Available', text: 'Websites and digital identity systems that help organisations communicate clearly and remain easy to find.' },
]

const orbitLayout = [
  { angle: '-9deg', orbitWidth: '74cqw', orbitHeight: '70cqw', nodeTop: '15cqw', inclination: '8deg', twist: '-4deg', duration: '104s', spin: '7s' },
  { angle: '81deg', orbitWidth: '84cqw', orbitHeight: '72cqw', nodeTop: '14cqw', inclination: '-10deg', twist: '8deg', duration: '104s', spin: '9s' },
  { angle: '99deg', orbitWidth: '84cqw', orbitHeight: '72cqw', nodeTop: '14cqw', inclination: '-10deg', twist: '8deg', duration: '104s', spin: '8s' },
  { angle: '270deg', orbitWidth: '94cqw', orbitHeight: '74cqw', nodeTop: '13cqw', inclination: '-15deg', twist: '-10deg', duration: '104s', spin: '11s' },
  { angle: '9deg', orbitWidth: '74cqw', orbitHeight: '70cqw', nodeTop: '15cqw', inclination: '8deg', twist: '-4deg', duration: '104s', spin: '10s' },
  { angle: '171deg', orbitWidth: '78cqw', orbitHeight: '70cqw', nodeTop: '15cqw', inclination: '9deg', twist: '-12deg', duration: '104s', spin: '8s' },
  { angle: '189deg', orbitWidth: '78cqw', orbitHeight: '70cqw', nodeTop: '15cqw', inclination: '9deg', twist: '-12deg', duration: '104s', spin: '12s' },
]

const services = [
  ['Custom software', 'Useful systems shaped around the way your organisation works — from records and approvals to reporting and integrations.', 'Business systems · Dashboards · Integrations · Role-based access'],
  ['School websites', 'A considered digital home for your school, with a clear identity and the everyday information families need.', 'News and notices · Downloads · SEO · Hosting'],
  ['Business websites', 'A confident online presence that helps customers understand what you do and how to reach you.', 'Online ordering · Galleries and menus · Contact and bookings'],
  ['Apps & dashboards', 'Mobile-friendly tools and dashboards for the people who manage work day to day.', 'Mobile-first · Admin dashboards · Notifications · Secure sign-in'],
  ['Hosting & support', 'We host what we build, and stay available to keep it running, updated, and supported.', 'Hosting · Updates · Backups · Support'],
]

type PackageOffer = {
  label: string
  name: string
  title: string
  description: string
  hosting: string
  included?: string
  features: string[]
  gain: string
  popular?: boolean
}

const schoolPackages: PackageOffer[] = [
  {
    label: 'School package',
    name: 'A34 School',
    title: 'The Foundation',
    description: 'A professional digital identity built specifically for schools, ready to serve your community online.',
    hosting: 'Monthly hosting & updates',
    features: ['6 curated pages', '.co.za domain included', '24/7 FAQ bot', 'School email included', 'WhatsApp link and basic chatbot', 'Online admissions', 'Admin Portal for updates managed by you', 'Student Portal for report downloads', 'Local SEO for regional visibility'],
    gain: 'Immediate credibility and a fast launch path for your school.',
  },
  {
    label: 'Education+',
    name: 'A34 School Pro',
    title: 'The Powerhouse',
    description: 'A complete school website with built-in commerce for uniforms, books, and supplies.',
    hosting: 'Monthly hosting & updates',
    included: 'Includes all A34 School features',
    features: ['E-commerce platform with payment integration', 'Online store for uniforms, books, and supplies', '8+ tailored pages', 'Up to 10 school email addresses', 'Multilingual AI chatbot', 'Invoice generator for EFT payments', 'National SEO strategy', '3 months of premium monitoring'],
    gain: 'A complete digital school ecosystem with built-in commerce.',
    popular: true,
  },
]

const commercialPackages: PackageOffer[] = [
  {
    label: 'Business',
    name: 'A34 Corp T1',
    title: 'The Foundation',
    description: 'A professional identity for new ventures and small practices, built to launch with confidence.',
    hosting: 'Monthly hosting & updates',
    features: ['6 curated pages', '.co.za domain included', '24/7 FAQ bot for customer questions', 'Business email included', 'WhatsApp link and basic chatbot', 'Online client application form', 'Local SEO for regional visibility'],
    gain: 'Immediate credibility, a polished identity, and a fast launch path.',
  },
  {
    label: 'Growth',
    name: 'A34 Corp T2',
    title: 'The Connector',
    description: 'A growth-oriented website to connect with local customers and manage leads intelligently.',
    hosting: 'Monthly hosting & updates',
    included: 'Includes all A34 Corp T1 benefits',
    features: ['8 tailored pages', 'Multilingual AI lead-generation bot', 'Up to 10 business email addresses', 'Invoice generator for EFT payments', 'Local SEO strategy', '3 months of premium monitoring'],
    gain: 'A digital secretary that qualifies and nurtures leads.',
    popular: true,
  },
  {
    label: 'Enterprise',
    name: 'A34 Corp T3',
    title: 'The Empire',
    description: 'An integrated commerce and customer-engagement solution for businesses ready to expand their market.',
    hosting: 'Monthly hosting & updates',
    features: ['E-commerce platform with payment integration', 'National SEO strategy', 'Voice-enabled AI assistant', 'Custom pages and full e-commerce', 'Priority performance optimisation', 'Dedicated support channel', '100 voice minutes per month included'],
    gain: 'Commerce and conversational tools working together to reach wider markets.',
  },
]

function PackageCard({ offer }: { offer: PackageOffer }) {
  const message = encodeURIComponent(`Hello Age Thirty4 Technologies, I would like to get started with the ${offer.name} package.`)

  return <article className={`package-card ${offer.popular ? 'popular' : ''}`}>
    {offer.popular && <span className="package-popular">Most popular</span>}
    <p className="package-label">{offer.label}</p>
    <h3>{offer.name}</h3>
    <p className="package-title">{offer.title}</p>
    <p className="package-description">{offer.description}</p>
    <p className="package-hosting">{offer.hosting}</p>
    {offer.included && <p className="package-included">{offer.included}</p>}
    <ul className="package-features">{offer.features.map((feature) => <li key={feature}><Check size={15} />{feature}</li>)}</ul>
    <p className="package-gain"><strong>What you gain:</strong> {offer.gain}</p>
    <a className="package-cta" href={`https://wa.me/27718962674?text=${message}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} />Get started on WhatsApp</a>
  </article>
}

const leaders = [
  { name: 'Someleze Mazwi', title: 'Managing Director', image: '/someleze-mazwi.png', alt: 'Someleze Mazwi wearing an Age Thirty4 Technologies polo' },
  { name: 'Abongile Ketsiwe', title: 'Business Relationship Director', image: '/abongile-ketsiwe.jpg', alt: 'Abongile Ketsiwe speaking at a conference podium' },
  { name: 'Siyabulela Matandela', title: 'Marketing Director', image: '/siyabulela-matandela.jpg', alt: 'Siyabulela Matandela in a burgundy suit' },
]

const schoolSites = [
  { name: 'Mt Hargreaves SSS', url: 'https://mthargreavessss.co.za' },
  { name: 'Jojo SSS', url: 'https://jojosss.co.za' },
  { name: 'Ludidi SSS', url: 'https://ludidisss.co.za' },
  { name: 'Rode SSS', url: 'https://rodesss.co.za' },
  { name: 'Harding Secondary', url: 'https://hardingsecondary.co.za' },
  { name: 'Sidinane SSS', url: 'https://sidinanesss.co.za' },
]
const clientSites: { name: string; url?: string; status?: string }[] = [
  { name: 'Luloyiso Funeral Services', url: 'https://luloyisofunerals.co.za' },
  { name: 'Loyiso Funerals', url: 'https://www.loyisofs.co.za' },
  { name: 'Tlotliso Divisions', url: 'https://tlotlisodivisions.co.za' },
  { name: 'Trio Bakery', status: 'In pipeline' },
]

const REVEAL_SELECTORS = [
  '.section-pad > .container > .eyebrow',
  '.section-pad > .container > .section-intro > *',
  '.belief-row > *',
  '.services-layout > *',
  '.solution-explorer > *',
  '.slate-heading > div',
  '.slate-copy > p:first-child',
  '.slate-copy > .mode-switch',
  '.slate-copy > .development-note',
  '.learning-flow',
  '.slate-features article',
  '.proof-columns > div',
  '.proof-footnote',
  '.package-group-heading',
  '.package-card',
  '.story-grid > div:first-child > *',
  '.timeline-item',
  '.process-grid article',
  '.leader-card',
  '.faq-grid > div:first-child > *',
  '.faq-list details',
  '.contact-grid > div:first-child > *',
  '.form-wrap',
].join(', ')

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow"><span className="eyebrow-dot" />{children}</p>
}

function BrandWatermark({ side = 'right', tone = 'gold' }: { side?: 'left' | 'right'; tone?: 'gold' | 'ink' }) {
  return <div className={`brand-watermark brand-watermark-${side} brand-watermark-${tone}`} aria-hidden="true">
    <span className="brand-watermark-sun" />
    <span className="brand-watermark-a">A</span>
    <span className="brand-watermark-34">34</span>
    <span className="brand-watermark-zigzag" />
  </div>
}

function SolutionExplorer({ selected, onSelect }: { selected: number; onSelect: (index: number) => void }) {
  return (
    <div className="solution-explorer">
      <div className="orbit-stage" role="group" aria-label="Seven connected Age Thirty4 solutions, shown around a shared centre">
        <div className="orbit orbit-outer" />
        <div className="orbit orbit-inner" />
        <div className="orbit-core"><Image src="/age-thirty4-logo.jpg" alt="Age Thirty4 Technologies logo" width={128} height={128} loading="eager" /></div>
        {pack.map((item, index) => {
          const angle = (index * 360) / pack.length - 90
          return <button key={item.id} className={`orbit-node node-${index} ${selected === index ? 'selected' : ''}`} style={{ '--angle': `${angle}deg` } as React.CSSProperties} aria-pressed={selected === index} onClick={() => onSelect(index)}>
            <span className="node-dot" /><span className="node-name">{item.category}</span>
          </button>
        })}
      </div>
      <div className="solution-detail" aria-live="polite">
        <div className="solution-copy" key={selected}>
          <p className="eyebrow">{pack[selected].category} <span className="status-pill">{pack[selected].status}</span></p>
          <h3>{pack[selected].name}</h3>
          <p>{pack[selected].text}</p>
        </div>
        <div className="solution-controls" role="group" aria-label="Choose a solution">
          {pack.map((item, index) => <button key={item.id} className={selected === index ? 'active' : ''} onClick={() => onSelect(index)} aria-pressed={selected === index}>{item.category}</button>)}
        </div>
        <p className="interaction-hint"><span aria-hidden="true">{'↗\uFE0E'}</span> Select a node to explore the connected work.</p>
      </div>
    </div>
  )
}

function EnquiryForm() {
  const [status, setStatus] = useState<'idle' | 'sending'>('idle')

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') || '').trim()
    const contact = String(form.get('contact') || '').trim()
    const service = String(form.get('service') || '').trim()
    const message = String(form.get('message') || '').trim()
    const subject = encodeURIComponent(`Website enquiry: ${service}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail or phone: ${contact}\nService: ${service}\n\n${message}`)

    setStatus('sending')
    window.location.href = `mailto:info@agethirty4.co.za?subject=${subject}&body=${body}`
  }

  return <form className="enquiry-form" onSubmit={handleSubmit}>
    <label>Name<input name="name" autoComplete="name" required maxLength={120} /></label>
    <label>Email or phone<input name="contact" autoComplete="email" required maxLength={254} /></label>
    <label>What do you need?
      <select id="enquiry-service" name="service" defaultValue="Custom software">
        <option>Custom software</option><option>School website</option><option>Business website</option><option>Learning platform</option><option>Something else</option>
      </select>
    </label>
    <label>Tell us a little more<textarea name="message" rows={4} maxLength={3000} placeholder="What would you like to make possible?" /></label>
    <label className="consent"><input type="checkbox" name="consent" value="true" required /><span>I consent to the use of these details to respond to my enquiry.</span></label>
    <p className="legal-consent-links">Read the <Link href="/privacy">Privacy Notice</Link> and <Link href="/terms">Terms and Conditions</Link>.</p>
    <button className="button button-dark submit-button" disabled={status === 'sending'} type="submit">{status === 'sending' ? 'Opening email...' : 'Send enquiry'} <ArrowUpRight size={17} /></button>
    <p className="form-message" role="status">Submitting opens your email app with your enquiry ready to send.</p>
  </form>
}

export default function AgeThirty4Site() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeService, setActiveService] = useState(0)
  const [slateMode, setSlateMode] = useState(0)
  const [selectedSolution, setSelectedSolution] = useState(0)
  const [activeOrbitOffering, setActiveOrbitOffering] = useState<number | null>(null)
  const serviceTabsRef = useRef<Array<HTMLButtonElement | null>>([])
  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])
  const handleServiceKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const step: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }
    let next: number | undefined
    if (event.key in step) next = (index + step[event.key] + services.length) % services.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = services.length - 1
    if (next === undefined) return
    event.preventDefault()
    setActiveService(next)
    serviceTabsRef.current[next]?.focus()
  }
  useEffect(() => {
    const root = document.documentElement
    const bar = document.querySelector<HTMLElement>('.scroll-progress')
    const header = document.querySelector<HTMLElement>('.site-header')
    let frame = 0
    const updateProgress = () => {
      frame = 0
      const distance = Math.max(1, root.scrollHeight - window.innerHeight)
      bar?.style.setProperty('transform', `scaleX(${Math.min(1, Math.max(0, window.scrollY / distance))})`)
      header?.classList.toggle('scrolled', window.scrollY > 24)
    }
    const requestUpdate = () => { if (!frame) frame = requestAnimationFrame(updateProgress) }
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)
    updateProgress()
    return () => {
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const targets = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTORS))
    const indexByParent = new Map<Element, number>()
    targets.forEach((element) => {
      const parent = element.parentElement ?? document.body
      const index = indexByParent.get(parent) ?? 0
      indexByParent.set(parent, index + 1)
      element.style.setProperty('--reveal-delay', `${Math.min(index, 6) * 70}ms`)
      element.classList.add('reveal')
    })
    document.documentElement.classList.add('reveal-ready')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      })
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
    targets.forEach((element) => observer.observe(element))
    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('reveal-ready')
      targets.forEach((element) => element.classList.remove('reveal', 'is-visible'))
    }
  }, [])
  const nav = [['What we build', '#services'], ['Solution pack', '#pack'], ['Learning', '#slate'], ['Our story', '#story'], ['Contact', '#contact']]
  const slateSteps = slateMode === 0
    ? ['Teacher sets the work', 'Learner completes it', 'The platform supports review', 'Learner practises the gaps', 'Teacher sees class insight']
    : ['Curriculum is loaded', 'The platform follows the class pace', 'Learner practises', 'Gaps get targeted work', 'School reviews progress']
  const openSolution = (index: number) => {
    setSelectedSolution(index)
    const behavior: ScrollBehavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    document.getElementById('pack')?.scrollIntoView({ behavior })
  }
  return <main>
    <div className="scroll-progress" aria-hidden="true" />
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Age Thirty4 Technologies home"><Image src="/age-thirty4-logo.jpg" alt="" width={48} height={48} priority /><span>AGE THIRTY4<small>TECHNOLOGIES</small></span></a>
      <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav-open' : ''} aria-label="Main navigation">{nav.map(([label, href]) => <a key={href} onClick={() => setMenuOpen(false)} href={href}>{label}</a>)}<a className="nav-cta" onClick={() => setMenuOpen(false)} href="#contact">Start a project <ArrowUpRight size={15} /></a></nav>
    </header>

    <section id="top" className="hero section-dark">
      <div className="hero-copy">
        <h1>We connect<br />what’s been<br /><em>left out.</em></h1>
        <p className="hero-deck">We turn real-world problems into fast, practical digital systems — built for the people who rely on them and the organisations that serve them.</p>
        <div className="hero-actions"><a className="button button-gold" href="#services">Explore what we build <ArrowRight size={17} /></a><a className="text-link light-link" href="#contact">Tell us what you need <ArrowDown size={15} /></a></div>
        <p className="hero-location">Working across South Africa <span /> Serving communities where it matters</p>
      </div>
      <div className="hero-art" onMouseLeave={() => setActiveOrbitOffering(null)}>
        <div className="hero-orbit-scene">
          <div className="hero-sunrise-horizon" />
          <div className="hero-orbit-nodes">
            {pack.map((item, index) => {
                const orbit = orbitLayout[index]
                return <div key={item.id} className={`hero-satellite-orbit satellite-orbit-${index} ${activeOrbitOffering === index ? 'selected' : ''}`} style={{ '--angle': orbit.angle, '--orbit-width': orbit.orbitWidth, '--orbit-height': orbit.orbitHeight, '--node-top': orbit.nodeTop, '--inclination': orbit.inclination, '--twist': orbit.twist, '--duration': orbit.duration, '--spin-duration': orbit.spin } as React.CSSProperties}>
                  <div className="hero-orbit-rotation">
                    <button
                      type="button"
                      className={`hero-orbit-node orbit-node-${index} ${activeOrbitOffering === index ? 'selected' : ''}`}
                      aria-label={`Explore ${item.category} discipline`}
                      aria-controls="hero-offering-detail"
                      aria-expanded={activeOrbitOffering === index}
                      onMouseEnter={() => setActiveOrbitOffering(index)}
                      onFocus={() => setActiveOrbitOffering(index)}
                      onClick={() => openSolution(index)}
                    />
                    <span className="hero-node-label">{item.category}</span>
                  </div>
              </div>
            })}
          </div>
          <div className="hero-brand-core">
            <div className="hero-logo-plaque"><Image src="/age-thirty4-logo.jpg" alt="" width={500} height={500} priority loading="eager" /></div>
          </div>
        </div>
        <aside className="hero-offering-detail" id="hero-offering-detail" aria-live="polite">
          {activeOrbitOffering === null ? (
            <div className="hero-offering-hint">
              <span>AGE THIRTY4 / WORLDS</span>
              <p>One core.<br />Seven connected worlds.</p>
              <ul className="hero-world-legend">
                {pack.map((item, index) => <li key={item.id}><span>0{index + 1}</span>{item.category}</li>)}
              </ul>
              <small>Hover or focus a world to explore it</small>
            </div>
          ) : (
            <div className="hero-offering-copy" key={pack[activeOrbitOffering].id}>
              <p className="hero-offering-meta">{pack[activeOrbitOffering].category}<span>{pack[activeOrbitOffering].status}</span></p>
              <h2>{pack[activeOrbitOffering].name}</h2>
              <p className="hero-offering-description">{pack[activeOrbitOffering].text}</p>
              <a href="#pack">Explore all solutions <ArrowRight size={14} /></a>
            </div>
          )}
        </aside>
      </div>
      <a href="#belief" className="hero-scroll" aria-label="Scroll to our belief">SCROLL TO EXPLORE <span /></a>
    </section>

    <section id="belief" className="belief section-pad watermarked-section"><BrandWatermark side="right" tone="ink" /><div className="container belief-row"><Eyebrow>Our point of view</Eyebrow><div><h2>Technology should reach <span>every community.</span></h2><p>Not just the places already served. We make digital tools that help organisations work better and open up new possibilities for the people they serve.</p></div></div></section>

    <section id="services" className="section-pad services-section watermarked-section"><BrandWatermark side="left" /><div className="container"><div className="section-intro"><div><Eyebrow>What we build</Eyebrow><h2>Software first.<br /><span>Built around you.</span></h2></div><p>Websites are one way we put technology to work. We also build systems, apps and dashboards shaped around your organisation.</p></div>
      <div className="services-layout"><div className="service-list" role="tablist" aria-label="Services" aria-orientation="vertical">{services.map(([title], index) => <button key={title} ref={(node) => { serviceTabsRef.current[index] = node }} id={`service-tab-${index}`} type="button" role="tab" aria-selected={activeService === index} aria-controls="service-panel" tabIndex={activeService === index ? 0 : -1} onKeyDown={(event) => handleServiceKeyDown(event, index)} className={activeService === index ? 'service-tab active' : 'service-tab'} onClick={() => setActiveService(index)}><span>0{index + 1}</span>{title}<ArrowUpRight size={18} /></button>)}</div>
        <article className="service-detail" role="tabpanel" id="service-panel" aria-labelledby={`service-tab-${activeService}`} tabIndex={0}><div className="service-copy" key={activeService}><p className="eyebrow">{String(activeService + 1).padStart(2, '0')} / SERVICES</p><h3>{services[activeService][0]}</h3><p>{services[activeService][1]}</p><div className="capability-line">{services[activeService][2].split(' · ').map((feature, index) => <span key={feature} style={{ '--i': index } as React.CSSProperties}>{feature}</span>)}</div><a className="text-link" href="#contact">Discuss this with us <ArrowRight size={16} /></a></div></article></div>
    </div></section>

    <section id="pack" className="section-pad pack-section section-dark watermarked-section"><BrandWatermark side="left" /><div className="container"><div className="section-intro"><div><Eyebrow>Connected by design</Eyebrow><h2>One core.<br /><span>Seven ways forward.</span></h2></div><p>Our solution pack brings together practical tools for learning, movement, trade, governance, connection, building, and a stronger digital presence.</p></div><SolutionExplorer selected={selectedSolution} onSelect={setSelectedSolution} /></div></section>

    <section id="slate" className="section-pad slate-section watermarked-section"><BrandWatermark side="right" tone="ink" /><div className="container"><div className="slate-heading"><div><Eyebrow>Our learning platform</Eyebrow><h2>Learning, untangled<span className="period">.</span></h2><p>Support for every learner.</p></div><a className="button button-outline" href="#contact">Discuss learning support <ArrowUpRight size={17} /></a></div>
      <div className="slate-body"><div className="slate-copy"><p>A learning platform currently in testing, designed to give each learner individual support while giving teachers a clearer view of class progress.</p><div className="mode-switch" role="group" aria-label="Learning platform mode"><button className={slateMode === 0 ? 'active' : ''} onClick={() => setSlateMode(0)} aria-pressed={slateMode === 0}>Teacher-led</button><button className={slateMode === 1 ? 'active' : ''} onClick={() => setSlateMode(1)} aria-pressed={slateMode === 1}>No teacher</button></div><p className="mode-description swap-in" key={slateMode}>{slateMode === 0 ? 'The teacher sets and marks the work. The platform supports each learner afterwards, focusing on the gaps.' : 'When a post is vacant or a teacher is absent, the platform can support the curriculum at the pace of the class.'}</p><p className="development-note"><span /> Currently in testing</p></div>
        <div className="learning-flow" aria-live="polite"><div className="flow-top"><span>HOW LEARNING MOVES</span><span>0{slateMode + 1} / 02</span></div>{slateSteps.map((step, index) => <div key={`${slateMode}-${step}`} className="flow-step"><span className="flow-number">0{index + 1}</span><span>{step}</span>{index === slateSteps.length - 1 && <Check size={16} />}</div>)}</div></div>
      <div className="slate-features">{[['Questions with room to think', 'Learners work on individual versions of the same question.'], ['Marking and review', 'Learners can see what they got wrong and why.'], ['A next step for each learner', 'The dashboard surfaces weak areas and points to the next focus.']].map(([title, text]) => <article key={title}><span className="feature-mark">{'↗\uFE0E'}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
    </div></section>

  <section id="proof" className="proof-section section-pad watermarked-section"><BrandWatermark side="right" tone="ink" /><div className="container"><Eyebrow>On the ground</Eyebrow><div className="section-intro proof-intro"><h2>Made with schools.<br /><span>Used by organisations.</span></h2><p>Our work is rooted in the people and places we want technology to serve.</p></div><div className="proof-columns"><div><p className="proof-label">SCHOOLS</p><ul>{schoolSites.map(({ name, url }) => <li key={name}>{url ? <a className="proof-site-link" href={url} target="_blank" rel="noopener noreferrer">{name}<ArrowUpRight size={14} /></a> : <>{name}<span>Website</span></>}</li>)}</ul></div><div><p className="proof-label">CLIENTS</p><ul>{clientSites.map(({ name, url, status }) => <li key={name}>{url ? <a className="proof-site-link" href={url} target="_blank" rel="noopener noreferrer">{name}<ArrowUpRight size={14} /></a> : <>{name}<span>{status ?? 'Website'}</span></>}</li>)}</ul></div></div><p className="proof-footnote">A selection of the schools and organisations we have built websites for.</p></div></section>

    <section id="plans" className="section-pad plans-section packages-section watermarked-section"><BrandWatermark side="left" tone="ink" /><div className="container"><div className="section-intro"><div><Eyebrow>Website packages</Eyebrow><h2>Made for the way<br /><span>you work.</span></h2></div><p>Choose a school or commercial package to start the conversation. We’ll confirm the right scope for your organisation.</p></div>
      <div className="package-group"><div className="package-group-heading"><h3>School Packages</h3><p>Digital foundations and connected tools for schools.</p></div><div className="package-grid package-grid-school">{schoolPackages.map((offer) => <PackageCard key={offer.name} offer={offer} />)}</div></div>
      <div className="package-group"><div className="package-group-heading"><h3>Commercial Packages</h3><p>Professional websites and business tools to support growth.</p></div><div className="package-grid package-grid-commercial">{commercialPackages.map((offer) => <PackageCard key={offer.name} offer={offer} />)}</div></div>
    </div></section>

    <section id="story" className="section-pad story-section section-dark watermarked-section"><BrandWatermark side="right" /><div className="container story-grid"><div><Eyebrow>Our story</Eyebrow><h2>From Brakpan<br />to <span>Matatiele.</span></h2><p>Age Thirty4 Technologies was started to connect people and organisations to the digital tools that move their work forward. Our roots are in Brakpan; today, we are based in Matatiele, Eastern Cape.</p><a href="#leaders" className="text-link light-link">Meet the people behind it <ArrowRight size={16} /></a></div><div className="timeline">{[['September 2025', 'Age Thirty4 is registered as a South African company, starting in Brakpan.'], ['March 2026', 'The company takes the name Age Thirty4 Technologies.'], ['2026', 'School websites go live across the Eastern Cape and KwaZulu-Natal.'], ['Now', 'A learning platform is in testing, with several practical solutions in development.'], ['Next', 'Taking schools and communities across all nine provinces online.']].map(([date, detail], i) => <div className="timeline-item" key={date}><span className="timeline-dot">0{i + 1}</span><div><p>{date}</p><span>{detail}</span></div></div>)}</div></div></section>

    <section id="how" className="section-pad process-section watermarked-section"><BrandWatermark side="left" /><div className="container"><Eyebrow>How we work</Eyebrow><div className="section-intro"><h2>Good work starts<br /><span>with listening.</span></h2><p>A clear, collaborative process, from the first conversation to ongoing care.</p></div><div className="process-grid">{[['Listen', 'We learn how your organisation works and what it needs.'], ['Design', 'You see the look and flow before we build.'], ['Build', 'We build, test, and host the system with you.'], ['Look after', 'We keep it running, updated, and supported.']].map(([title, desc], i) => <article key={title}><span className="process-no">0{i + 1}</span><h3>{title}</h3><p>{desc}</p></article>)}</div></div></section>

    <section id="leaders" className="section-pad leadership-section watermarked-section"><BrandWatermark side="right" tone="ink" /><div className="container"><div className="section-intro"><div><Eyebrow>Leadership</Eyebrow><h2>Built by people who<br /><span>know the work.</span></h2></div><p>A South African team bringing practical experience to schools, businesses and communities.</p></div><div className="leader-grid">{leaders.map((person, index) => <article className="leader-card" key={person.name}><div className="leader-image"><Image src={person.image} alt={person.alt} fill sizes="(max-width: 720px) 90vw, 32vw" style={{ objectPosition: index === 0 ? '50% 18%' : index === 1 ? '68% 28%' : '50% 20%' }} /><span className="leader-index">0{index + 1}</span></div><div className="leader-info"><p className="leader-title">{person.title}</p><div className="leader-name-row"><h3>{person.name}</h3><span className="leader-arrow" aria-hidden="true">↗</span></div></div></article>)}</div></div></section>

    <section id="faq" className="section-pad faq-section watermarked-section"><BrandWatermark side="left" tone="ink" /><div className="container faq-grid"><div><Eyebrow>Questions, answered</Eyebrow><h2>Good to<br /><span>know.</span></h2><p>Still not sure where to start? We’re happy to talk it through.</p><a className="text-link" href="#contact">Ask us directly <ArrowRight size={16} /></a></div><div className="faq-list">{[
      ['Do you only build websites?', 'No. We are a software company first. We build systems, apps and learning tools; websites are one of our services.'],
      ['Can you build a website for my school?', 'Yes. We build and host school websites, and we are active in the Eastern Cape and KwaZulu-Natal, with plans to expand across South Africa.'],
      ['What learning solutions do you offer?', 'We are developing a learning platform currently in testing, with support for teachers and individual learners.'],
      ['Which areas are still in development?', 'Our work includes transport coordination, local markets, public management, community connectivity, and applied innovation.'],
      ['Where do you operate?', 'Brakpan, Matatiele, Kokstad, Emalahleni, Ku Gompo, Durban, and Pietermaritzburg.'],
  ['How do I get a quote?', 'Use the enquiry form below or WhatsApp us to start a conversation about your organisation.'],
    ].map(([question, answer]) => <details key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div></div></section>

    <section id="contact" className="contact-section section-pad section-dark watermarked-section"><BrandWatermark side="right" /><div className="container contact-grid"><div><Eyebrow>Let’s talk</Eyebrow><h2>Start with<br /><span>what matters.</span></h2><p>Tell us where you want to go. We’ll get back to you with a practical next step.</p><div className="contact-address"><p>AGE THIRTY4 TECHNOLOGIES (PTY) LTD</p><address>Operating across<br />Brakpan · Matatiele · Kokstad<br />Emalahleni · Ku Gompo · Durban · Pietermaritzburg</address><a href="mailto:info@agethirty4.co.za">info@agethirty4.co.za <ArrowUpRight size={14} /></a></div><p className="email-note">Use the form to open a prepared email in your preferred email app. You remain in control of sending it.</p></div><div className="form-wrap"><EnquiryForm /></div></div></section>

    <footer className="site-footer"><a className="footer-brand" href="#top">AGE THIRTY4 <span>TECHNOLOGIES</span></a><p>Useful systems. Connected communities.</p><a href="#top" aria-label="Back to top">Back to top ↑</a><nav className="footer-legal-links" aria-label="Legal"><Link href="/privacy">Privacy Notice</Link><Link href="/terms">Terms and Conditions</Link></nav><small>© {new Date().getFullYear()} Age Thirty4 Technologies (Pty) Ltd · Reg. 2025/744461/07</small></footer>
    <a className="whatsapp-float" href="https://wa.me/27718962674?text=Hello%20Age%20Thirty4%20Technologies%2C%20I%20would%20like%20to%20make%20an%20enquiry." target="_blank" rel="noopener noreferrer" aria-label="Chat with Age Thirty4 Technologies on WhatsApp"><MessageCircle size={20} aria-hidden="true" /><span>WhatsApp</span></a>
  </main>
}
