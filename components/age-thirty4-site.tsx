'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Menu, X } from 'lucide-react'

const pack = [
  { id: 'learn', name: 'Slate', category: 'Learn', status: 'Live · free testing', text: 'An AI-assisted learning system that gives every learner a path of their own, while helping teachers see where the class needs support.' },
  { id: 'move', name: 'Somatekisi', category: 'Move', status: 'In development', text: 'A demand and alerts concept for minibus taxi associations.' },
  { id: 'trade', name: 'Mureki', category: 'Trade', status: 'Product', text: 'A virtual mall app being developed for a more connected local marketplace.' },
  { id: 'govern', name: 'ITMS', category: 'Govern', status: 'In development', text: 'A governance system concept for the municipal tender lifecycle.' },
  { id: 'connect', name: 'Rural connectivity', category: 'Connect', status: 'In development', text: 'Network and data connectivity designed for rural communities.' },
  { id: 'build', name: 'Age Thirty4 Labs', category: 'Build', status: 'Future division', text: 'A future division exploring robotics, electronics, and learning kits for schools.' },
  { id: 'present', name: 'Websites & identity', category: 'Present', status: 'Live', text: 'Websites, digital identity, search visibility, and hosting for schools and businesses.' },
]

const services = [
  ['Custom software', 'Useful systems shaped around the way your organisation works — from records and approvals to reporting and integrations.', 'Business systems · Dashboards · Integrations · Role-based access'],
  ['School websites', 'A considered digital home for your school, with a clear identity and the everyday information families need.', 'News and notices · Downloads · SEO · Hosting'],
  ['Business websites', 'A confident online presence that helps customers understand what you do and how to reach you.', 'Online ordering · Galleries and menus · Contact and bookings'],
  ['Apps & dashboards', 'Mobile-friendly tools and dashboards for the people who manage work day to day.', 'Mobile-first · Admin dashboards · Notifications · Secure sign-in'],
  ['Hosting & support', 'We host what we build, and stay available to keep it running, updated, and supported.', 'Hosting · Updates · Backups · Support'],
]

const leaders = [
  { name: 'Siyabulela Matandela', title: 'Marketing Director', bio: 'Takes our products to the public and builds the Age Thirty4 brand.', image: '/siyabulela-matandela.jpg', alt: 'Siyabulela Matandela in a burgundy suit' },
  { name: 'Abongile Ketsiwe', title: 'Business Relationship Director', bio: 'Builds the relationships, funding, and partnerships that help our work grow.', image: '/abongile-ketsiwe.jpg', alt: 'Abongile Ketsiwe speaking at a conference podium' },
  { name: 'Someleze Mazwi', title: 'Managing Director', bio: 'Brings 13 years of experience in South African municipal tendering.', image: '/someleze-mazwi.png', alt: 'Someleze Mazwi wearing an Age Thirty4 Technologies polo' },
]

const schoolNames = ['Mt Hargreaves SSS', 'Jojo SSS', 'Ludidi SSS', 'Rode SSS', 'Harding Secondary', 'Sidinane SSS']
const clientNames = ['Luloyiso Funeral Services', 'Loyiso Funerals', 'Tlotliso Divisions', 'Trio Bakery']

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
  '.plan-card',
  '.no-prices',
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

function SolutionExplorer() {
  const [selected, setSelected] = useState(0)
  return (
    <div className="solution-explorer">
      <div className="orbit-stage" role="group" aria-label="Seven connected Age Thirty4 solutions, shown around a shared centre">
        <div className="orbit orbit-outer" />
        <div className="orbit orbit-inner" />
        <div className="orbit-core"><Image src="/age-thirty4-logo.jpg" alt="Age Thirty4 Technologies logo" width={128} height={128} /></div>
        {pack.map((item, index) => {
          const angle = (index * 360) / pack.length - 90
          return <button key={item.id} className={`orbit-node node-${index} ${selected === index ? 'selected' : ''}`} style={{ '--angle': `${angle}deg` } as React.CSSProperties} aria-pressed={selected === index} onClick={() => setSelected(index)}>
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
          {pack.map((item, index) => <button key={item.id} className={selected === index ? 'active' : ''} onClick={() => setSelected(index)} aria-pressed={selected === index}>{item.category}</button>)}
        </div>
        <p className="interaction-hint"><span aria-hidden="true">{'↗\uFE0E'}</span> Select a node to explore the connected work.</p>
      </div>
    </div>
  )
}

function EnquiryForm() {
  return <form className="enquiry-form" onSubmit={(event) => event.preventDefault()}>
    <label>Name<input name="name" autoComplete="name" required maxLength={120} /></label>
    <label>Email or phone<input name="contact" autoComplete="email" required maxLength={254} /></label>
    <label>What do you need?
      <select id="enquiry-service" name="service" defaultValue="Custom software">
        <option>Custom software</option><option>School website</option><option>Business website</option><option>Slate for my school</option><option>Something else</option>
      </select>
    </label>
    <label>Tell us a little more<textarea name="message" rows={4} maxLength={3000} placeholder="What would you like to make possible?" /></label>
    <label className="consent"><input type="checkbox" name="consent" value="true" required /><span>I agree that Age Thirty4 may use these details to respond to my enquiry (POPIA).</span></label>
    <button className="button button-dark submit-button" disabled type="submit">Enquiry form unavailable <ArrowUpRight size={17} /></button>
    <p className="form-message error" role="status">This form cannot save or send enquiries until secure storage is connected. Email <a href="mailto:info@agethirty4.co.za">info@agethirty4.co.za</a> instead.</p>
  </form>
}

export default function AgeThirty4Site() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeService, setActiveService] = useState(0)
  const [slateMode, setSlateMode] = useState(0)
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
    let frame = 0
    const updateProgress = () => {
      frame = 0
      const distance = Math.max(1, root.scrollHeight - window.innerHeight)
      bar?.style.setProperty('transform', `scaleX(${Math.min(1, Math.max(0, window.scrollY / distance))})`)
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
  const nav = [['What we build', '#services'], ['Solution pack', '#pack'], ['Slate', '#slate'], ['Our story', '#story'], ['Contact', '#contact']]
  const slateSteps = slateMode === 0
    ? ['Teacher sets the work', 'Learner completes it', 'Slate marks and explains', 'Learner practises the gaps', 'Teacher sees class insight']
    : ['Curriculum is loaded', 'Slate follows the class pace', 'Learner practises', 'Gaps get targeted work', 'School reviews progress']
  return <main>
    <div className="scroll-progress" aria-hidden="true" />
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Age Thirty4 Technologies home"><Image src="/age-thirty4-logo.jpg" alt="" width={48} height={48} priority /><span>AGE THIRTY4<small>TECHNOLOGIES</small></span></a>
      <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav-open' : ''} aria-label="Main navigation">{nav.map(([label, href]) => <a key={href} onClick={() => setMenuOpen(false)} href={href}>{label}</a>)}<a className="nav-cta" onClick={() => setMenuOpen(false)} href="#contact">Start a project <ArrowUpRight size={15} /></a></nav>
    </header>

    <section id="top" className="hero section-dark">
      <div className="hero-copy">
        <Eyebrow>Software made for the real world</Eyebrow>
        <h1>We connect what’s been <em>left out.</em></h1>
        <p className="hero-deck">We build custom software and useful digital systems for communities and organisations — designed around the way people actually live and work.</p>
        <div className="hero-actions"><a className="button button-gold" href="#services">Explore what we build <ArrowRight size={17} /></a><a className="text-link light-link" href="#contact">Tell us what you need <ArrowDown size={15} /></a></div>
        <p className="hero-location">Matatiele, Eastern Cape <span /> Working across South Africa</p>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="hero-grid" />
        <div className="hero-wheel hero-wheel-a" /><div className="hero-wheel hero-wheel-b" />
        <div className="hero-hub"><Image src="/age-thirty4-logo.jpg" alt="" width={168} height={168} priority /></div>
        <span className="hero-point point-a" /><span className="hero-point point-b" /><span className="hero-point point-c" /><span className="hero-point point-d" />
        <span className="hero-label label-a">PEOPLE</span><span className="hero-label label-b">SYSTEMS</span><span className="hero-label label-c">PLACES</span>
      </div>
      <a href="#belief" className="hero-scroll" aria-label="Scroll to our belief">SCROLL TO EXPLORE <span /></a>
    </section>

    <section id="belief" className="belief section-pad"><div className="container belief-row"><Eyebrow>Our point of view</Eyebrow><div><h2>Technology should reach <span>every community.</span></h2><p>Not just the places already served. We make digital tools that help organisations work better and open up new possibilities for the people they serve.</p></div></div></section>

    <section id="services" className="section-pad services-section"><div className="container"><div className="section-intro"><div><Eyebrow>What we build</Eyebrow><h2>Software first.<br /><span>Built around you.</span></h2></div><p>Websites are one way we put technology to work. We also build systems, apps and dashboards shaped around your organisation.</p></div>
      <div className="services-layout"><div className="service-list" role="tablist" aria-label="Services" aria-orientation="vertical">{services.map(([title], index) => <button key={title} ref={(node) => { serviceTabsRef.current[index] = node }} id={`service-tab-${index}`} type="button" role="tab" aria-selected={activeService === index} aria-controls="service-panel" tabIndex={activeService === index ? 0 : -1} onKeyDown={(event) => handleServiceKeyDown(event, index)} className={activeService === index ? 'service-tab active' : 'service-tab'} onClick={() => setActiveService(index)}><span>0{index + 1}</span>{title}<ArrowUpRight size={18} /></button>)}</div>
        <article className="service-detail" role="tabpanel" id="service-panel" aria-labelledby={`service-tab-${activeService}`} tabIndex={0}><div className="service-copy" key={activeService}><p className="eyebrow">{String(activeService + 1).padStart(2, '0')} / SERVICES</p><h3>{services[activeService][0]}</h3><p>{services[activeService][1]}</p><div className="capability-line">{services[activeService][2].split(' · ').map((feature, index) => <span key={feature} style={{ '--i': index } as React.CSSProperties}>{feature}</span>)}</div><a className="text-link" href="#contact">Discuss this with us <ArrowRight size={16} /></a></div></article></div>
    </div></section>

    <section id="pack" className="section-pad pack-section section-dark"><div className="container"><div className="section-intro"><div><Eyebrow>Connected by design</Eyebrow><h2>One core.<br /><span>Seven ways forward.</span></h2></div><p>Our solution pack brings together practical tools for learning, movement, trade, governance, connection, building, and a stronger digital presence.</p></div><SolutionExplorer /></div></section>

    <section id="slate" className="section-pad slate-section"><div className="container"><div className="slate-heading"><div><Eyebrow>Our flagship learning product</Eyebrow><h2>Meet Slate<span className="period">.</span></h2><p>Schoolwork untangled.</p></div><a className="button button-outline" href="https://www.slate-alis.co.za" target="_blank" rel="noopener noreferrer">Visit Slate <ArrowUpRight size={17} /></a></div>
      <div className="slate-body"><div className="slate-copy"><p>Slate is an AI-assisted learning system designed to give every learner their own path and give teachers a clearer view of the class.</p><div className="mode-switch" role="group" aria-label="Slate learning mode"><button className={slateMode === 0 ? 'active' : ''} onClick={() => setSlateMode(0)} aria-pressed={slateMode === 0}>Teacher-led</button><button className={slateMode === 1 ? 'active' : ''} onClick={() => setSlateMode(1)} aria-pressed={slateMode === 1}>No teacher</button></div><p className="mode-description swap-in" key={slateMode}>{slateMode === 0 ? 'The teacher sets and marks the work. Slate supports each learner afterwards, focusing on the gaps.' : 'When a post is vacant or a teacher is absent, Slate can deliver the curriculum at the pace of the class.'}</p><p className="development-note"><span /> Currently in free testing</p></div>
        <div className="learning-flow" aria-live="polite"><div className="flow-top"><span>HOW LEARNING MOVES</span><span>0{slateMode + 1} / 02</span></div>{slateSteps.map((step, index) => <div key={`${slateMode}-${step}`} className="flow-step"><span className="flow-number">0{index + 1}</span><span>{step}</span>{index === slateSteps.length - 1 && <Check size={16} />}</div>)}</div></div>
      <div className="slate-features">{[['Questions with room to think', 'Learners work on individual versions of the same question.'], ['Marking and review', 'Learners can see what they got wrong and why.'], ['A next step for each learner', 'The dashboard surfaces weak areas and points to the next focus.']].map(([title, text]) => <article key={title}><span className="feature-mark">{'↗\uFE0E'}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
    </div></section>

    <section id="proof" className="proof-section section-pad"><div className="container"><Eyebrow>On the ground</Eyebrow><div className="section-intro proof-intro"><h2>Made with schools.<br /><span>Used by organisations.</span></h2><p>Our work is rooted in the people and places we want technology to serve.</p></div><div className="proof-columns"><div><p className="proof-label">SCHOOLS</p><ul>{schoolNames.map((name) => <li key={name}>{name}<span>Website</span></li>)}</ul></div><div><p className="proof-label">CLIENTS</p><ul>{clientNames.map((name) => <li key={name}>{name}<span>Website</span></li>)}</ul></div></div><p className="proof-footnote">A selection of the schools and organisations we have built websites for.</p></div></section>

    <section id="plans" className="section-pad plans-section"><div className="container"><div className="section-intro"><div><Eyebrow>Website plans</Eyebrow><h2>A starting point.<br /><span>Not a price list.</span></h2></div><p>Every organisation has different needs. Choose a direction to start the conversation — we’ll scope the work with you and provide a quote.</p></div><div className="plan-grid">{[
      ['Foundation', 'A clean, fast presence.', ['Up to 5 pages', 'Mobile friendly', 'Contact form', 'Hosting setup'], 'Business website'],
      ['Growth', 'For organisations that publish and grow.', ['Everything in Foundation', 'News, gallery and downloads', 'SEO', 'Content updates'], 'School website'],
      ['Flagship', 'A full digital front door.', ['Everything in Growth', 'Applications or online ordering', 'Admin dashboard', 'Priority support'], 'Custom software'],
    ].map(([name, desc, items, service], index) => <article className={index === 1 ? 'plan-card featured' : 'plan-card'} key={name as string}><p className="plan-index">0{index + 1} / WEBSITE PLAN</p><h3>{name as string}</h3><p className="plan-description">{desc as string}</p><ul>{(items as string[]).map(item => <li key={item}><Check size={15} />{item}</li>)}</ul><a className="text-link" href="#contact" onClick={() => { const select = document.querySelector<HTMLSelectElement>('#enquiry-service'); if (select) select.value = service as string }}>Request a quote <ArrowRight size={16} /></a></article>)}</div><p className="no-prices">Plans are conversation starters. Pricing is provided by quote after we understand your requirements.</p></div></section>

    <section id="story" className="section-pad story-section section-dark"><div className="container story-grid"><div><Eyebrow>Our story</Eyebrow><h2>From Brakpan<br />to <span>Matatiele.</span></h2><p>Age Thirty4 Technologies was started to connect people and organisations to the digital tools that move their work forward. Our roots are in Brakpan; today, we are based in Matatiele, Eastern Cape.</p><a href="#leaders" className="text-link light-link">Meet the people behind it <ArrowRight size={16} /></a></div><div className="timeline">{[['September 2025', 'Age Thirty4 is registered as a South African company, starting in Brakpan.'], ['March 2026', 'The company takes the name Age Thirty4 Technologies.'], ['2026', 'School websites go live across the Eastern Cape and KwaZulu-Natal.'], ['Now', 'Slate is in free testing, with more products in development.'], ['Next', 'Taking schools and communities across all nine provinces online.']].map(([date, detail], i) => <div className="timeline-item" key={date}><span className="timeline-dot">0{i + 1}</span><div><p>{date}</p><span>{detail}</span></div></div>)}</div></div></section>

    <section id="how" className="section-pad process-section"><div className="container"><Eyebrow>How we work</Eyebrow><div className="section-intro"><h2>Good work starts<br /><span>with listening.</span></h2><p>A clear, collaborative process, from the first conversation to ongoing care.</p></div><div className="process-grid">{[['Listen', 'We learn how your organisation works and what it needs.'], ['Design', 'You see the look and flow before we build.'], ['Build', 'We build, test, and host the system with you.'], ['Look after', 'We keep it running, updated, and supported.']].map(([title, desc], i) => <article key={title}><span className="process-no">0{i + 1}</span><h3>{title}</h3><p>{desc}</p></article>)}</div></div></section>

    <section id="leaders" className="section-pad leadership-section"><div className="container"><div className="section-intro"><div><Eyebrow>The people behind it</Eyebrow><h2>Leadership with<br /><span>lived experience.</span></h2></div><p>A team building relationships and practical technology for a more connected future.</p></div><div className="leader-grid">{leaders.map((person) => <article className="leader-card" key={person.name}><div className="leader-image"><Image src={person.image} alt={person.alt} fill sizes="(max-width: 720px) 90vw, 32vw" /></div><div className="leader-info"><p className="leader-title">{person.title}</p><h3>{person.name}</h3><p>{person.bio}</p></div></article>)}</div></div></section>

    <section id="faq" className="section-pad faq-section"><div className="container faq-grid"><div><Eyebrow>Questions, answered</Eyebrow><h2>Good to<br /><span>know.</span></h2><p>Still not sure where to start? We’re happy to talk it through.</p><a className="text-link" href="#contact">Ask us directly <ArrowRight size={16} /></a></div><div className="faq-list">{[
      ['Do you only build websites?', 'No. We are a software company first. We build systems, apps and learning tools; websites are one of our services.'],
      ['Can you build a website for my school?', 'Yes. We build and host school websites, and we are active in the Eastern Cape and KwaZulu-Natal, with plans to expand across South Africa.'],
      ['What is Slate, and can I use it?', 'Slate is our AI-assisted learning system. It is in a free testing period. Visit slate-alis.co.za to learn more.'],
      ['Which products are still in development?', 'Somatekisi, ITMS and our rural connectivity solution are in development. Age Thirty4 Labs is a future division.'],
      ['Where are you based?', 'We started in Brakpan and are based in Matatiele, Eastern Cape.'],
      ['How do I get a quote?', 'Email info@agethirty4.co.za or choose a website plan as a starting point. We’ll come back with a plan for your organisation.'],
    ].map(([question, answer]) => <details key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div></div></section>

    <section id="contact" className="contact-section section-pad section-dark"><div className="container contact-grid"><div><Eyebrow>Let’s talk</Eyebrow><h2>Start with<br /><span>what matters.</span></h2><p>Tell us where you want to go. We’ll get back to you with a practical next step.</p><div className="contact-address"><p>AGE THIRTY4 TECHNOLOGIES (PTY) LTD</p><address>Caba Location, Magadla A/A<br />Matatiele 4730<br />Eastern Cape, South Africa</address><a href="mailto:info@agethirty4.co.za">info@agethirty4.co.za <ArrowUpRight size={14} /></a></div><p className="email-note">The enquiry form is inactive because persistent storage has not been connected. Contact us directly by email. Owner email notifications are not enabled until the sender domain is verified.</p></div><div className="form-wrap"><EnquiryForm /></div></div></section>

    <footer className="site-footer"><a className="footer-brand" href="#top">AGE THIRTY4 <span>TECHNOLOGIES</span></a><p>Useful systems. Connected communities.</p><a href="#top" aria-label="Back to top">Back to top ↑</a><small>© {new Date().getFullYear()} Age Thirty4 Technologies (Pty) Ltd · Reg. 2025/744461/07</small></footer>
  </main>
}
