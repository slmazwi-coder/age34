import Link from 'next/link'
import type { ReactNode } from 'react'

type LegalSection = {
  title: string
  content: ReactNode
}

type LegalDocumentProps = {
  title: string
  description: string
  sections: LegalSection[]
}

export default function LegalDocument({ title, description, sections }: LegalDocumentProps) {
  return <main className="legal-page">
    <header className="legal-top">
      <Link className="legal-brand" href="/">AGE THIRTY4 <span>TECHNOLOGIES</span></Link>
      <Link className="legal-home" href="/">Back to website <span aria-hidden="true">↗</span></Link>
    </header>
    <article className="legal-document">
      <div className="legal-heading">
        <p className="eyebrow">AGE THIRTY4 TECHNOLOGIES / LEGAL</p>
        <h1>{title}</h1>
        <p className="legal-description">{description}</p>
        <p className="legal-updated">Effective date: 29 December 2026</p>
      </div>
      <div className="legal-sections">
        {sections.map((section, index) => <section className="legal-section" key={section.title}>
          <span className="legal-section-number">{String(index + 1).padStart(2, '0')}</span>
          <div><h2>{section.title}</h2>{section.content}</div>
        </section>)}
      </div>
      <footer className="legal-footer">
        <p>Questions about this page? Contact <a href="mailto:info@agethirty4.co.za">info@agethirty4.co.za</a>.</p>
        <nav aria-label="Legal pages"><Link href="/privacy">Privacy Notice</Link><Link href="/terms">Terms and Conditions</Link></nav>
      </footer>
    </article>
  </main>
}